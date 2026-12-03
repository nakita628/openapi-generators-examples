import { os } from '@orpc/server'
import { DeleteDocumentRequestSchema, DeleteDocumentResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteDocument',
    description:
      '<p>Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document.</p> <p>Before you delete the document, we recommend that you use <a>DeleteAssociation</a> to disassociate all managed nodes that are associated with the document.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDocumentRequestSchema)
  .output(DeleteDocumentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
