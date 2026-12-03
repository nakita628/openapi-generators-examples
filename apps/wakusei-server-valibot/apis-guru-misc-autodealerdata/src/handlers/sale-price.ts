import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      jwt: v.string(),
      brandName: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
    }),
  )
  .output(BasicModelStatsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
