import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ jwt: type('string'), brandName: type('string'), 'regionName?': type('string') }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
