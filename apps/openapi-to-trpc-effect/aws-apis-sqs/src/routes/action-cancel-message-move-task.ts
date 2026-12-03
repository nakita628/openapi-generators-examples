import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCancelMessageMoveTaskRouter = t.router({
  getActionCancelMessageMoveTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TaskHandle: Schema.String,
          Action: Schema.Literal('CancelMessageMoveTask'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelMessageMoveTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CancelMessageMoveTask'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
