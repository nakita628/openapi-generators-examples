import { os } from '@orpc/server'
import { GetUsageForecastRequestSchema, GetUsageForecastResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetUsageForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
    description:
      'Retrieves a forecast for how much Amazon Web Services predicts that you will use over the forecast time period that you select, based on your past usage. ',
    successDescription: 'Success',
  })
  .input(GetUsageForecastRequestSchema)
  .output(GetUsageForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
