import { os } from '@orpc/server'
import {
  GetScalingPlanResourceForecastDataRequestSchema,
  GetScalingPlanResourceForecastDataResponseSchema,
} from '../components'

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
      description:
        '<p>Retrieves the forecast data for a scalable resource.</p> <p>Capacity forecasts are represented as predicted values, or data points, that are calculated using historical data points from a specified CloudWatch load metric. Data points are available for up to 56 days. </p>',
      successDescription: 'Success',
    })
    .input(GetScalingPlanResourceForecastDataRequestSchema)
    .output(GetScalingPlanResourceForecastDataResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
