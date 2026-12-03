import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Token: v.optional(v.string()),
      Address: v.optional(v.string()),
      Port: v.optional(v.string()),
      Protocol: v.optional(v.string()),
      AccessType: v.optional(v.string()),
      ResponseTime: v.optional(v.string()),
      IsSsl: v.optional(v.string()),
      Uptime: v.optional(v.string()),
      Country: v.optional(v.string()),
      Continent: v.optional(v.string()),
      Timezone: v.optional(v.string()),
      LastTested: v.optional(v.string()),
    }),
  )
  .output(ProxySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
