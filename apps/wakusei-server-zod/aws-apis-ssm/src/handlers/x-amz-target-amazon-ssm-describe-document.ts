import { os } from '@orpc/server'
import { DescribeDocumentRequestSchema, DescribeDocumentResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeDocument',
    description:
      'Describes the specified Amazon Web Services Systems Manager document (SSM document).',
    successDescription: 'Success',
  })
  .input(DescribeDocumentRequestSchema)
  .output(DescribeDocumentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
