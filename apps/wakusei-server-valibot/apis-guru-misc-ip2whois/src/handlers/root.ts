import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Lookup WHOIS information',
    successDescription: 'Get response from IP2WHOIS',
  })
  .input(v.object({ domain: v.string(), key: v.string(), format: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
