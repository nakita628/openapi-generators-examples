import { os } from '@orpc/server'
import {
  BatchGetDocumentStatusRequestSchema,
  BatchGetDocumentStatusResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus',
    description:
      '<p>Returns the indexing status for one or more documents submitted with the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html"> BatchPutDocument</a> API.</p> <p>When you use the <code>BatchPutDocument</code> API, documents are indexed asynchronously. You can use the <code>BatchGetDocumentStatus</code> API to get the current status of a list of documents so that you can determine if they have been successfully indexed.</p> <p>You can also use the <code>BatchGetDocumentStatus</code> API to check the status of the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchDeleteDocument.html"> BatchDeleteDocument</a> API. When a document is deleted from the index, Amazon Kendra returns <code>NOT_FOUND</code> as the status.</p>',
    successDescription: 'Success',
  })
  .input(BatchGetDocumentStatusRequestSchema)
  .output(BatchGetDocumentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
