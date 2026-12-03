import { os } from '@orpc/server'
import { DescribePipelineRequestSchema, DescribePipelineResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribePipeline',
    description: 'Describes the details of a pipeline.',
    successDescription: 'Success',
  })
  .input(DescribePipelineRequestSchema)
  .output(DescribePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
