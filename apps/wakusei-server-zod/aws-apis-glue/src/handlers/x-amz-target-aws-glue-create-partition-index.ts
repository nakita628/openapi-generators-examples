import { os } from '@orpc/server'
import {
  CreatePartitionIndexRequestSchema,
  CreatePartitionIndexResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCreatePartitionIndex = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreatePartitionIndex',
    description: 'Creates a specified partition index in an existing table.',
    successDescription: 'Success',
  })
  .input(CreatePartitionIndexRequestSchema)
  .output(CreatePartitionIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
