import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jwt: v.string(),
      zipCode: v.pipe(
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
