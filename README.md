# Zevectra SDK
Dependency-free JS client with TypeScript declarations for the simulation HTTP API. Not a wallet or transaction signer. Node >=22. npm test. Install from GitHub or import locally. Amounts are integer strings. Configure an API URL and optional bearer token; never expose a secret in frontend code.

`const client = new ZevectraClient({baseUrl:'http://127.0.0.1:8787'}); await client.capacity();`
