import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageCommentReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const messageCommentReactionsRouter = t.router({
  getMessageCommentReactions: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        message_comment_id: z.int32(),
      }),
    )
    .output(z.array(MessageCommentReactionEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageCommentReactions: t.procedure
    .output(MessageCommentReactionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessageCommentReactionsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MessageCommentReactionEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessageCommentReactionsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
