import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jwt: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(DealershipDataPaginatedRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
