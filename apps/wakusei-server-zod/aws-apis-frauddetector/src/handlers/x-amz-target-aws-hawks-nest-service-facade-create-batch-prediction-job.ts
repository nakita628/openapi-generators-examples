import { os } from '@orpc/server'
import {
  CreateBatchPredictionJobRequestSchema,
  CreateBatchPredictionJobResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchPredictionJob',
    description: 'Creates a batch prediction job.',
    successDescription: 'Success',
  })
  .input(CreateBatchPredictionJobRequestSchema)
  .output(CreateBatchPredictionJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
