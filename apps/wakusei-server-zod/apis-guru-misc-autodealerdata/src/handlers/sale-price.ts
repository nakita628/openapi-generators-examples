import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  )
  .output(BasicModelStatsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
