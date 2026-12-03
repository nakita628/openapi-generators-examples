import { os } from '@orpc/server'
import * as v from 'valibot'
import { BINLookupResponseSchema } from '../components'

export const getBinLookup = os
  .route({
    method: 'GET',
    path: '/bin-lookup',
    tags: ['E-commerce'],
    summary: 'BIN Lookup',
    description:
      'Perform a BIN (Bank Identification Number) or IIN (Issuer Identification Number) lookup',
  })
  .input(v.object({ 'bin-number': v.string(), 'customer-ip': v.optional(v.string()) }))
  .output(BINLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
