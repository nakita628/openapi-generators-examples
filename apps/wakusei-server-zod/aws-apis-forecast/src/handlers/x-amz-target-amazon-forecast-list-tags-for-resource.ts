import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.ListTagsForResource',
    description: 'Lists the tags for an Amazon Forecast resource.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
