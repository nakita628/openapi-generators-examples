import { os } from '@orpc/server'
import { UpdateDocumentRequestSchema, UpdateDocumentResultSchema } from '../components'

export const postXAmzTargetAmazonSSMUpdateDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateDocument',
    description: 'Updates one or more values for an SSM document.',
    successDescription: 'Success',
  })
  .input(UpdateDocumentRequestSchema)
  .output(UpdateDocumentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
