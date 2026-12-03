import { os } from '@orpc/server'
import { GetAnomaliesRequestSchema, GetAnomaliesResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
    description:
      "Retrieves all of the cost anomalies detected on your account during the time period that's specified by the <code>DateInterval</code> object. Anomalies are available for up to 90 days.",
    successDescription: 'Success',
  })
  .input(GetAnomaliesRequestSchema)
  .output(GetAnomaliesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
