import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiKeyParamSchema, FilterParamSchema, UDPRNResponseSchema } from '../components'

export const getUdprnUdprn = os
  .route({
    method: 'GET',
    path: '/udprn/{udprn}',
    tags: ['UK'],
    summary: 'Retrieve by UDPRN',
    description:
      'Returns an address as identified by its Unique Delivery Point Reference Number (UDPRN).\n\nYou may find it useful to store UDPRN information as it can be used to retrieve the most recent information for an address. It can also be used to test for a deleted address.\n\nUDPRNs are an eight digit unique numeric code (e.g. 25962203) for any premise on the Postcode Address File. It\'s essentially a unique identifier for every address in the UK that Royal Mail has in its database.\n\n## Testing\n\nTo test your implementation of our API we have a range of test UDPRNs that yield both successful and unsuccessful responses to your request.\n\nThey are the following:\n\n- `0` Returns a successful UDPRN lookup response\n  `2000`\n- `-1` Returns "UDPRN not found", error `4044`\n- `-2` Returns "no lookups remaining", error `4020`\n- `-3` Returns "daily (or individual) lookup limit breached",\n  error `4021`\n\nTest request undergo the usual authentication and restriction rules. This is to help surface any issues that occur during implementation and does not cost you a lookup.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      udprn: z.string(),
      api_key: ApiKeyParamSchema.exactOptional(),
      filter: FilterParamSchema.exactOptional(),
    }),
  )
  .output(UDPRNResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
