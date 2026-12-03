import { os } from '@orpc/server'
import {
  BatchDeleteTableVersionRequestSchema,
  BatchDeleteTableVersionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchDeleteTableVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
    description: 'Deletes a specified batch of versions of a table.',
    successDescription: 'Success',
  })
  .input(BatchDeleteTableVersionRequestSchema)
  .output(BatchDeleteTableVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
