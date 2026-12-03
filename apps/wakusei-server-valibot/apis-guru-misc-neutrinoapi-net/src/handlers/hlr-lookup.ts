import { os } from '@orpc/server'
import * as v from 'valibot'
import { HLRLookupResponseSchema } from '../components'

export const getHlrLookup = os
  .route({
    method: 'GET',
    path: '/hlr-lookup',
    tags: ['Telephony'],
    summary: 'HLR Lookup',
    description:
      'Connect to the global mobile cellular network and retrieve the status of a mobile device',
  })
  .input(v.object({ number: v.string(), 'country-code': v.optional(v.string()) }))
  .output(HLRLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
