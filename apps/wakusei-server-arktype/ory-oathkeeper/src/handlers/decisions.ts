import { os } from '@orpc/server'

export const getDecisions = os
  .route({
    method: 'GET',
    path: '/decisions',
    tags: ['api'],
    summary: 'Access Control Decision API',
    description:
      "> This endpoint works with all HTTP Methods (GET, POST, PUT, ...) and matches every path prefixed with /decisions.\n\nThis endpoint mirrors the proxy capability of ORY Oathkeeper's proxy functionality but instead of forwarding the\nrequest to the upstream server, returns 200 (request should be allowed), 401 (unauthorized), or 403 (forbidden)\nstatus codes. This endpoint can be used to integrate with other API Proxies like Ambassador, Kong, Envoy, and many more.",
    successDescription: 'An empty response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
