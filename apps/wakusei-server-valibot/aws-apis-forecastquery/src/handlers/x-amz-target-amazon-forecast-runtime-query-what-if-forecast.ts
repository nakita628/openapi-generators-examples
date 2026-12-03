import { os } from '@orpc/server'
import { QueryWhatIfForecastRequestSchema, QueryWhatIfForecastResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastRuntimeQueryWhatIfForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast',
    description: 'Retrieves a what-if forecast.',
    successDescription: 'Success',
  })
  .input(QueryWhatIfForecastRequestSchema)
  .output(QueryWhatIfForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
