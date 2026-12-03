import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      jwt: type('string'),
      dealerID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DealershipDataRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
