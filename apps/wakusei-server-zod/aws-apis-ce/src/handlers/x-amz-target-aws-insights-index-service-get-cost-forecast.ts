import { os } from '@orpc/server'
import { GetCostForecastRequestSchema, GetCostForecastResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetCostForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
    description:
      'Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the forecast time period that you select, based on your past costs. ',
    successDescription: 'Success',
  })
  .input(GetCostForecastRequestSchema)
  .output(GetCostForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
