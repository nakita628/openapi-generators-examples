import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentARNSchema, ListDocumentVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentVersionsRouter = t.router({
  postXAmzTargetAmazonSSMListDocumentVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Name: v.intersect([
          DocumentARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the document. You can specify an Amazon Resource Name (ARN).',
            ),
          ),
        ]),
      }),
    )
    .output(ListDocumentVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
