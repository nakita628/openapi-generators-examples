import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Check if an IP address is proxy',
    successDescription: 'Get response from IP2Proxy',
  })
  .input(
    v.object({
      package: v.optional(v.string()),
      ip: v.string(),
      format: v.optional(v.picklist(['json', 'xml'])),
      key: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
