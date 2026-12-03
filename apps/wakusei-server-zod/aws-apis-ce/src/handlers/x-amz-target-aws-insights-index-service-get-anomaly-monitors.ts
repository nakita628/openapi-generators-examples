import { os } from '@orpc/server'
import { GetAnomalyMonitorsRequestSchema, GetAnomalyMonitorsResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
    description:
      'Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
    successDescription: 'Success',
  })
  .input(GetAnomalyMonitorsRequestSchema)
  .output(GetAnomalyMonitorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
