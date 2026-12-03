import { os } from '@orpc/server'
import {
  DeleteBatchPredictionJobRequestSchema,
  DeleteBatchPredictionJobResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob',
    description: 'Deletes a batch prediction job.',
    successDescription: 'Success',
  })
  .input(DeleteBatchPredictionJobRequestSchema)
  .output(DeleteBatchPredictionJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
