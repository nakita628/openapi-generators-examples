import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentARNSchema, ListDocumentVersionsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListDocumentVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    description: 'List all versions for a document.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Name: v.intersect([
        DocumentARNSchema,
        v.pipe(
          v.any(),
          v.description('The name of the document. You can specify an Amazon Resource Name (ARN).'),
        ),
      ]),
    }),
  )
  .output(ListDocumentVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
