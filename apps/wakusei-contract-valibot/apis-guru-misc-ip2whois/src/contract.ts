import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Lookup WHOIS information',
      successDescription: 'Get response from IP2WHOIS',
    })
    .input(v.object({ domain: v.string(), key: v.string(), format: v.optional(v.string()) })),
}
