import { os } from '@orpc/server'
import { type } from 'arktype'
import { DealershipDataRespSchema } from '../components'

export const getGetDealers = os
  .route({
    method: 'GET',
    path: '/getDealers',
    tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
    summary: 'Premium. Dealers in a zip code.',
    description:
      'Premium. Dealership information in a given zip code using the first 4 digits. Returns name, address, state, zipCode, and IDs.\nFor example a call with the zip code 92701 would return dealers with zip codes in the range [92700, 92709]',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jwt: type('string'),
      zipCode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DealershipDataRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
