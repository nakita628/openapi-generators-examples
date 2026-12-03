import { os } from '@orpc/server'
import { ClassifyDocumentRequestSchema, ClassifyDocumentResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ClassifyDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ClassifyDocument',
    description:
      '<p>Creates a new document classification request to analyze a single document in real-time, using a previously created and trained custom model and an endpoint.</p> <p>You can input plain text or you can upload a single-page input document (text, PDF, Word, or image). </p> <p>If the system detects errors while processing a page in the input document, the API response includes an entry in <code>Errors</code> that describes the errors.</p> <p>If the system detects a document-level error in your input document, the API returns an <code>InvalidRequestException</code> error response. For details about this exception, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync-err.html"> Errors in semi-structured documents</a> in the Comprehend Developer Guide. </p>',
    successDescription: 'Success',
  })
  .input(ClassifyDocumentRequestSchema)
  .output(ClassifyDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
