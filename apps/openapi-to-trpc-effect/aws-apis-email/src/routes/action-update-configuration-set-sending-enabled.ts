import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionUpdateConfigurationSetSendingEnabledRouter = t.router({
  getActionUpdateConfigurationSetSendingEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationSetName: Schema.String,
          Enabled: Schema.Boolean,
          Action: Schema.Literal('UpdateConfigurationSetSendingEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationSetSendingEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateConfigurationSetSendingEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
