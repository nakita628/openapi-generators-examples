import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentARNSchema, ListDocumentVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentVersionsRouter = t.router({
  postXAmzTargetAmazonSSMListDocumentVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          DocumentARNSchema,
          z
            .any()
            .meta({
              description:
                'The name of the document. You can specify an Amazon Resource Name (ARN).',
            }),
        ),
      }),
    )
    .output(ListDocumentVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
