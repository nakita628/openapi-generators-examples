import { os } from '@orpc/server'

export const getClientIp = os
  .route({
    method: 'GET',
    path: '/client_ip',
    tags: ['settings'],
    summary: "get the caller's IP address",
    description:
      "The address of the client making the request, as token IP allowlists see it: forwarding\nheaders are believed only from the proxies in TRUSTED_PROXIES, or, when it is unset, from\nloopback and the private ranges, never from Cloudflare. Behind a proxy that is not trusted,\nthis is the proxy's address. Empty when the server cannot tell.\n",
    successDescription: "the caller's IP address",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
