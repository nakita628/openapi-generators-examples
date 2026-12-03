import { os } from '@orpc/server'
import { CreateImageVersionRequestSchema, CreateImageVersionResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateImageVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateImageVersion',
    description:
      'Creates a version of the SageMaker image specified by <code>ImageName</code>. The version represents the Amazon Elastic Container Registry (ECR) container image specified by <code>BaseImage</code>.',
    successDescription: 'Success',
  })
  .input(CreateImageVersionRequestSchema)
  .output(CreateImageVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
