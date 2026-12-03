import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

export const getGetRegionBrandMarketShare = os
  .route({
    method: 'GET',
    path: '/getRegionBrandMarketShare',
    tags: ['Sales Data', 'Analyst Plan Or Greater'],
    summary: 'Market share of a brand in region',
    description:
      'Market share of a given brand in a given region by number of vehicles sold over the last 45 days.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      brandName: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
