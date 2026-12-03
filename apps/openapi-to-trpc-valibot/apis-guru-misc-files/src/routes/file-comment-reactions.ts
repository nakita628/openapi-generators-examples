import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileCommentReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const fileCommentReactionsRouter = t.router({
  postFileCommentReactions: t.procedure.output(FileCommentReactionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteFileCommentReactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
