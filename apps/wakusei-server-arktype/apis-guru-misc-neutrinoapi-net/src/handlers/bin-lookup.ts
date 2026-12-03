import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'bin-number': type('string'), 'customer-ip?': type('string') }))
  .output(BINLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
