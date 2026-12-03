import { os } from '@orpc/server'
import {
  CreateModelCardExportJobRequestSchema,
  CreateModelCardExportJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateModelCardExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateModelCardExportJob',
    description: 'Creates an Amazon SageMaker Model Card export job.',
    successDescription: 'Success',
  })
  .input(CreateModelCardExportJobRequestSchema)
  .output(CreateModelCardExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
