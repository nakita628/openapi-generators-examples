import { os } from '@orpc/server'
import { type } from 'arktype'
import { BasicModelStatsRespSchema } from '../components'

export const getSalePrice = os
  .route({
    method: 'GET',
    path: '/salePrice',
    tags: ['Pricing Data', 'Starter Plan Or Greater'],
    summary: 'Stats on sale price of new vehicles',
    description:
      'Average, median, standard deviation, and population variance of the sale price of new vehicles over the last 15 days for a given brand and region.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
    successDescription: 'Successful Response',
  })
  .input(type({ jwt: type('string'), brandName: type('string'), 'regionName?': type('string') }))
  .output(BasicModelStatsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
