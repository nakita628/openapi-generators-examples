import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsCreateRouter = t.router({
  postCommentsCreate: t.procedure
    .input(
      z.object({
        id: z.uuid().exactOptional(),
        documentId: z.uuid(),
        parentCommentId: z.uuid().exactOptional(),
        data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
        text: z
          .string()
          .max(10000)
          .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
          .exactOptional(),
        anchorText: z
          .string()
          .meta({
            description:
              "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
          })
          .exactOptional(),
        anchorPrefix: z
          .string()
          .meta({
            description:
              'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          })
          .exactOptional(),
        anchorSuffix: z
          .string()
          .meta({
            description:
              'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
