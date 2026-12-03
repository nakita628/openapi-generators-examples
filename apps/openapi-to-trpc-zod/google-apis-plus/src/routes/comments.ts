import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        commentId: z.string(),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
