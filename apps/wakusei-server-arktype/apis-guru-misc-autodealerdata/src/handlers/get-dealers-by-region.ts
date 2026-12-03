import { os } from '@orpc/server'
import { type } from 'arktype'
import { DealershipDataPaginatedRespSchema } from '../components'

export const getGetDealersByRegion = os
  .route({
    method: 'GET',
    path: '/getDealersByRegion',
    tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
    summary: 'Premium. Dealers in a region.',
    description:
      'Premium. Dealership information in a given region. Returns name, address, state, zipCode, and IDs. Results are paginated with up to 30 results per page.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jwt: type('string'),
      'regionName?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DealershipDataPaginatedRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
