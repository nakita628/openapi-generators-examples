import { os } from '@orpc/server'
import { GetDocumentRequestSchema, GetDocumentResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetDocument',
    description:
      'Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document).',
    successDescription: 'Success',
  })
  .input(GetDocumentRequestSchema)
  .output(GetDocumentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
