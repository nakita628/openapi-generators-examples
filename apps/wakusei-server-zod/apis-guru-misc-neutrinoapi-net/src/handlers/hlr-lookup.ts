import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ number: z.string(), 'country-code': z.string().exactOptional() }))
  .output(HLRLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
