import { os } from '@orpc/server'
import * as v from 'valibot'
import { DealershipDataRespSchema } from '../components'

export const getGetDealersByID = os
  .route({
    method: 'GET',
    path: '/getDealersByID',
    tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
    summary: 'Premium. Dealers by ID',
    description:
      'Premium. Dealership information using the internal ID. Returns name, address, state, zipCode, and ID for a single dealer in the same format as the /getDealers endpoint.\nDealer IDs are generally retrieved via the /getDealers or /getDealersByRegion endpoints.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      dealerID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DealershipDataRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
