import { os } from '@orpc/server'
import { type } from 'arktype'
import { BucketRespSchema } from '../components'

export const getSalePriceHistogram = os
  .route({
    method: 'GET',
    path: '/salePriceHistogram',
    tags: ['Pricing Data', 'Starter Plan Or Greater'],
    summary: 'Histogram of sales price of new vehicles by model',
    description:
      'Histogram of the sale price of vehicles over the last 45 days for a given model and region. \nPrice buckets are grouped in units of $1000\nThe available brand, model, and region names can be retrieved from their respective endpoints.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jwt: type('string'),
      modelName: type('string'),
      brandName: type('string'),
      'regionName?': type('string'),
    }),
  )
  .output(BucketRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
