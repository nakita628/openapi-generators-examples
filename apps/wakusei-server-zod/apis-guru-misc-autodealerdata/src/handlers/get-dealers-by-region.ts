import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(DealershipDataPaginatedRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
