import { os } from '@orpc/server'
import {
  UpdateMonitoringAlertRequestSchema,
  UpdateMonitoringAlertResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateMonitoringAlert = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
    description: 'Update the parameters of a model monitor alert.',
    successDescription: 'Success',
  })
  .input(UpdateMonitoringAlertRequestSchema)
  .output(UpdateMonitoringAlertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
