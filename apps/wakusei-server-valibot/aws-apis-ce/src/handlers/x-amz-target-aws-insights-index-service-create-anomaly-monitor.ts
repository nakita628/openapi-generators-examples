import { os } from '@orpc/server'
import {
  CreateAnomalyMonitorRequestSchema,
  CreateAnomalyMonitorResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
    description:
      'Creates a new cost anomaly detection monitor with the requested type and monitor specification. ',
    successDescription: 'Success',
  })
  .input(CreateAnomalyMonitorRequestSchema)
  .output(CreateAnomalyMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
