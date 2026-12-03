import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      zipCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DealershipDataRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
