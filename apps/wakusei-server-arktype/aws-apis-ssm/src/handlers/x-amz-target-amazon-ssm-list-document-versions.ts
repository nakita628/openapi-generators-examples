import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentARNSchema, ListDocumentVersionsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListDocumentVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    description: 'List all versions for a document.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Name: type(DocumentARNSchema).and(
        type('unknown').describe(
          'The name of the document. You can specify an Amazon Resource Name (ARN).',
        ),
      ),
    }),
  )
  .output(ListDocumentVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
