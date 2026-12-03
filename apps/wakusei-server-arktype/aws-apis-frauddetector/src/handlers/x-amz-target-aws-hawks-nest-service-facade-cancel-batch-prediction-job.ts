import { os } from '@orpc/server'
import {
  CancelBatchPredictionJobRequestSchema,
  CancelBatchPredictionJobResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob',
    description: 'Cancels the specified batch prediction job.',
    successDescription: 'Success',
  })
  .input(CancelBatchPredictionJobRequestSchema)
  .output(CancelBatchPredictionJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
