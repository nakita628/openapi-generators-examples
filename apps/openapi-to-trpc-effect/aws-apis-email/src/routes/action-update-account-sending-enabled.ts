import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionUpdateAccountSendingEnabledRouter = t.router({
  getActionUpdateAccountSendingEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('UpdateAccountSendingEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountSendingEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateAccountSendingEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
