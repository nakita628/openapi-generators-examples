import { os } from '@orpc/server'
import { BatchPutDocumentRequestSchema, BatchPutDocumentResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceBatchPutDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument',
    description:
      '<p>Adds one or more documents to an index.</p> <p>The <code>BatchPutDocument</code> API enables you to ingest inline documents or a set of documents stored in an Amazon S3 bucket. Use this API to ingest your text and unstructured text into an index, add custom attributes to the documents, and to attach an access control list to the documents added to the index.</p> <p>The documents are indexed asynchronously. You can see the progress of the batch using Amazon Web Services CloudWatch. Any error messages related to processing the batch are sent to your Amazon Web Services CloudWatch log.</p> <p>For an example of ingesting inline documents using Python and Java SDKs, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-binary-doc.html">Adding files directly to an index</a>.</p>',
    successDescription: 'Success',
  })
  .input(BatchPutDocumentRequestSchema)
  .output(BatchPutDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
