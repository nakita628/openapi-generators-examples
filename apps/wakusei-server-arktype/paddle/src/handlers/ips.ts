import { os } from '@orpc/server'
import { IpAddressResponseSchema } from '../components'

export const getIps = os
  .route({
    method: 'GET',
    path: '/ips',
    tags: ['IP addresses'],
    summary: 'Get Paddle IP addresses',
    description:
      "Returns Paddle IP addresses. You can add these IP addresses to your allowlist.\n\nIP addresses returned are for the environment that you're making the request in. For example, making the request to the production base URL returns all production IP addresses.",
    successDescription: 'The request has succeeded.',
  })
  .output(IpAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
