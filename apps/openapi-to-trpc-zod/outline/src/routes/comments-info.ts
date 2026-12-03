import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsInfoRouter = t.router({
  postCommentsInfo: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        includeAnchorText: z
          .boolean()
          .meta({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CommentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
