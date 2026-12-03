import { os } from '@orpc/server'
import {
  DescribeModelCardExportJobRequestSchema,
  DescribeModelCardExportJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeModelCardExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
    description: 'Describes an Amazon SageMaker Model Card export job.',
    successDescription: 'Success',
  })
  .input(DescribeModelCardExportJobRequestSchema)
  .output(DescribeModelCardExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
