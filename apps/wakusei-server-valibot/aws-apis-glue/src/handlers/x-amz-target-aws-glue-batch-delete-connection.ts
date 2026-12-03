import { os } from '@orpc/server'
import {
  BatchDeleteConnectionRequestSchema,
  BatchDeleteConnectionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchDeleteConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchDeleteConnection',
    description: 'Deletes a list of connection definitions from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(BatchDeleteConnectionRequestSchema)
  .output(BatchDeleteConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
