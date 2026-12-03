import { os } from '@orpc/server'
import { DescribeLabelingJobRequestSchema, DescribeLabelingJobResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeLabelingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeLabelingJob',
    description: 'Gets information about a labeling job.',
    successDescription: 'Success',
  })
  .input(DescribeLabelingJobRequestSchema)
  .output(DescribeLabelingJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
