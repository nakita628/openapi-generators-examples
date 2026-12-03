import { os } from '@orpc/server'
import { UpdatePartitionRequestSchema, UpdatePartitionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdatePartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdatePartition',
    description: 'Updates a partition.',
    successDescription: 'Success',
  })
  .input(UpdatePartitionRequestSchema)
  .output(UpdatePartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
