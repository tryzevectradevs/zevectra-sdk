export class ApiError extends Error {constructor(status,message){super(message);this.name='ApiError';this.status=status;}}
export class ZevectraClient {
  #base;#token;#fetch;#timeout;
  constructor({baseUrl='http://127.0.0.1:8787',token='',fetchImpl=globalThis.fetch,timeout=10000}={}){
    const u=new URL(baseUrl);if(u.username||u.password||u.search||u.hash||!['http:','https:'].includes(u.protocol))throw new Error('invalid base URL');
    if(u.protocol==='http:'&&!['localhost','127.0.0.1','[::1]'].includes(u.hostname))throw new Error('HTTPS required outside loopback');
    if(!Number.isInteger(timeout)||timeout<1||timeout>60000)throw new Error('invalid timeout');
    this.#base=u.href.replace(/\/$/,'');this.#token=token;this.#fetch=fetchImpl;this.#timeout=timeout;
  }
  async #request(path,method='GET',input,idempotencyKey){
    const headers={accept:'application/json'};if(this.#token)headers.authorization='Bearer '+this.#token;if(input!==undefined)headers['content-type']='application/json';
    if(idempotencyKey!==undefined){if(typeof idempotencyKey!=='string'||!/^[a-zA-Z0-9._:-]{1,100}$/.test(idempotencyKey))throw new Error('invalid idempotency key');headers['idempotency-key']=idempotencyKey;}
    const r=await this.#fetch(this.#base+path,{method,headers,body:input===undefined?undefined:JSON.stringify(input),signal:AbortSignal.timeout(this.#timeout),redirect:'error'});
    const data=await r.json();if(!r.ok)throw new ApiError(r.status,data.error||'request failed');return data;
  }
  health(){return this.#request('/health');}
  listPools(){return this.#request('/v1/pools');}
  capacity(poolId='demo'){if(typeof poolId!=='string'||!/^[a-zA-Z0-9._:-]{1,100}$/.test(poolId)||poolId==='.'||poolId==='..')throw new Error('invalid pool id');return this.#request('/v1/pools/'+poolId);}
  quote(input){return this.#request('/v1/quote','POST',input);}
  reserve(input,{idempotencyKey}={}){return this.#request('/v1/reservations','POST',input,idempotencyKey);}
  #id(id){if(typeof id!=='string'||!/^[a-zA-Z0-9-]{1,100}$/.test(id))throw new Error('invalid reservation id');return id;}
  status(id){return this.#request('/v1/reservations/'+this.#id(id));}
  release(id){return this.#request('/v1/reservations/'+this.#id(id)+'/release','POST');}
  settle(id){return this.#request('/v1/reservations/'+this.#id(id)+'/settle','POST');}
}
