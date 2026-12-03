import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'bin-number': z.string(), 'customer-ip': z.string().exactOptional() }))
  .output(BINLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
