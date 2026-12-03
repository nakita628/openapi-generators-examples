import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileCommentReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const fileCommentReactionsRouter = t.router({
  postFileCommentReactions: t.procedure
    .output(Schema.toStandardSchemaV1(FileCommentReactionEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileCommentReactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
