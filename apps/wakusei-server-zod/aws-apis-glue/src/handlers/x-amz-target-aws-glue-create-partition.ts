import { os } from '@orpc/server'
import { CreatePartitionRequestSchema, CreatePartitionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreatePartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreatePartition',
    description: 'Creates a new partition.',
    successDescription: 'Success',
  })
  .input(CreatePartitionRequestSchema)
  .output(CreatePartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
