import { os } from '@orpc/server'
import { GetPartitionRequestSchema, GetPartitionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetPartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetPartition',
    description: 'Retrieves information about a specified partition.',
    successDescription: 'Success',
  })
  .input(GetPartitionRequestSchema)
  .output(GetPartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
