import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

export const getGetRegionMarketShare = os
  .route({
    method: 'GET',
    path: '/getRegionMarketShare',
    tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
    summary: 'Market share of all brands in region',
    description:
      'Market share of a all brands in a given region by number of vehicles sold over the last 45 days.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
