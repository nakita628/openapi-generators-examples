import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
