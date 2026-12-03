import { os } from '@orpc/server'
import { BatchDeleteDocumentRequestSchema, BatchDeleteDocumentResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument',
    description:
      '<p>Removes one or more documents from an index. The documents must have been added with the <code>BatchPutDocument</code> API.</p> <p>The documents are deleted asynchronously. You can see the progress of the deletion by using Amazon Web Services CloudWatch. Any error messages related to the processing of the batch are sent to you CloudWatch log.</p>',
    successDescription: 'Success',
  })
  .input(BatchDeleteDocumentRequestSchema)
  .output(BatchDeleteDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
