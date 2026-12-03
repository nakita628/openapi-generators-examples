import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentARNSchema, ListDocumentVersionsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListDocumentVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    description: 'List all versions for a document.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Name: z.intersection(
        DocumentARNSchema,
        z
          .any()
          .meta({
            description: 'The name of the document. You can specify an Amazon Resource Name (ARN).',
          }),
      ),
    }),
  )
  .output(ListDocumentVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
