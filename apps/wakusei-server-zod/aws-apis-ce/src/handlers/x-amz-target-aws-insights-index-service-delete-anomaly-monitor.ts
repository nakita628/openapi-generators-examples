import { os } from '@orpc/server'
import {
  DeleteAnomalyMonitorRequestSchema,
  DeleteAnomalyMonitorResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
    description: 'Deletes a cost anomaly monitor. ',
    successDescription: 'Success',
  })
  .input(DeleteAnomalyMonitorRequestSchema)
  .output(DeleteAnomalyMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
