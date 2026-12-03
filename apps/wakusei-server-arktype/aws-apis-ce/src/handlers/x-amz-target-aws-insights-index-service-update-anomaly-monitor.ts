import { os } from '@orpc/server'
import {
  UpdateAnomalyMonitorRequestSchema,
  UpdateAnomalyMonitorResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
    description:
      "Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past. ",
    successDescription: 'Success',
  })
  .input(UpdateAnomalyMonitorRequestSchema)
  .output(UpdateAnomalyMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
