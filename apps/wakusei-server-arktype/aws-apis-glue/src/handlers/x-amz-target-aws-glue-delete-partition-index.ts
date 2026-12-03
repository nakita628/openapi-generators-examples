import { os } from '@orpc/server'
import {
  DeletePartitionIndexRequestSchema,
  DeletePartitionIndexResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeletePartitionIndex = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeletePartitionIndex',
    description: 'Deletes a specified partition index from an existing table.',
    successDescription: 'Success',
  })
  .input(DeletePartitionIndexRequestSchema)
  .output(DeletePartitionIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
