import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetIdentityFeedbackForwardingEnabledRouter = t.router({
  getActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identity: Schema.String,
          ForwardingEnabled: Schema.Boolean,
          Action: Schema.Literal('SetIdentityFeedbackForwardingEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetIdentityFeedbackForwardingEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
