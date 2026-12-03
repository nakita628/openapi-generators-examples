import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ jwt: type('string'), 'regionName?': type('string') }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
