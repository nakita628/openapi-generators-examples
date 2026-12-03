import { os } from '@orpc/server'
import {
  CreateAppImageConfigRequestSchema,
  CreateAppImageConfigResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateAppImageConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateAppImageConfig',
    description:
      'Creates a configuration for running a SageMaker image as a KernelGateway app. The configuration specifies the Amazon Elastic File System (EFS) storage volume on the image, and a list of the kernels in the image.',
    successDescription: 'Success',
  })
  .input(CreateAppImageConfigRequestSchema)
  .output(CreateAppImageConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
