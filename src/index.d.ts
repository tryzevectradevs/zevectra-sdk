export type Amount = string;
export type Input = {poolId:string;amount:Amount;ttl:number};
export type Capacity = {poolId:string;capacity:Amount;available:Amount;locked:Amount;consumed:Amount;mode:'simulation'};
export type Quote = Input & {available:Amount;fillable:boolean;mode:'simulation'};
export type Reservation = {id:string;poolId:string;amount:Amount;createdAt:number;expiresAt:number;status:'reserved'|'released'|'settled'|'expired';mode:'simulation'};
export class ApiError extends Error {readonly status:number;constructor(status:number,message:string)}
export class ZevectraClient {
 constructor(options?:{baseUrl?:string;token?:string;fetchImpl?:typeof fetch;timeout?:number});
 health():Promise<{ok:boolean;mode:'simulation'}>;listPools():Promise<{pools:Omit<Capacity,'mode'>[];mode:'simulation'}>;capacity(poolId?:string):Promise<Capacity>;quote(input:Input):Promise<Quote>;reserve(input:Input,options?:{idempotencyKey?:string}):Promise<Reservation>;status(id:string):Promise<Reservation>;release(id:string):Promise<Reservation>;settle(id:string):Promise<Reservation>;
}
