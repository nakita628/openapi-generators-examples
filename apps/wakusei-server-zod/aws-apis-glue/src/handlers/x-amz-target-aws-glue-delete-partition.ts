import { os } from '@orpc/server'
import { DeletePartitionRequestSchema, DeletePartitionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeletePartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeletePartition',
    description: 'Deletes a specified partition.',
    successDescription: 'Success',
  })
  .input(DeletePartitionRequestSchema)
  .output(DeletePartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
