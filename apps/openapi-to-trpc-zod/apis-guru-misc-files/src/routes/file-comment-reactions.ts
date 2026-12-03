import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileCommentReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const fileCommentReactionsRouter = t.router({
  postFileCommentReactions: t.procedure.output(FileCommentReactionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteFileCommentReactionsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
