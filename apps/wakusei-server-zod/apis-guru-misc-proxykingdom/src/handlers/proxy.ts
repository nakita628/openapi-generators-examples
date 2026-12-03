import { os } from '@orpc/server'
import * as z from 'zod'
import { ProxySchema } from '../components'

export const getProxy = os
  .route({
    method: 'GET',
    path: '/proxy',
    tags: ['Proxy'],
    summary: 'Gets a random proxy for chosen parameters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Token: z.string().exactOptional(),
      Address: z.string().exactOptional(),
      Port: z.string().exactOptional(),
      Protocol: z.string().exactOptional(),
      AccessType: z.string().exactOptional(),
      ResponseTime: z.string().exactOptional(),
      IsSsl: z.string().exactOptional(),
      Uptime: z.string().exactOptional(),
      Country: z.string().exactOptional(),
      Continent: z.string().exactOptional(),
      Timezone: z.string().exactOptional(),
      LastTested: z.string().exactOptional(),
    }),
  )
  .output(ProxySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
