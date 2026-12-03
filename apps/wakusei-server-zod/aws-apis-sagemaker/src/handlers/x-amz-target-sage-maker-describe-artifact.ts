import { os } from '@orpc/server'
import { DescribeArtifactRequestSchema, DescribeArtifactResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeArtifact',
    description: 'Describes an artifact.',
    successDescription: 'Success',
  })
  .input(DescribeArtifactRequestSchema)
  .output(DescribeArtifactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
