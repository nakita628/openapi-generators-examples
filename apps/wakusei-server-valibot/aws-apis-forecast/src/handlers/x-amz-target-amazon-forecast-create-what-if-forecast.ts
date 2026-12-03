import { os } from '@orpc/server'
import {
  CreateWhatIfForecastRequestSchema,
  CreateWhatIfForecastResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastCreateWhatIfForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
    description:
      'A what-if forecast is a forecast that is created from a modified version of the baseline forecast. Each what-if forecast incorporates either a replacement dataset or a set of transformations to the original dataset. ',
    successDescription: 'Success',
  })
  .input(CreateWhatIfForecastRequestSchema)
  .output(CreateWhatIfForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
