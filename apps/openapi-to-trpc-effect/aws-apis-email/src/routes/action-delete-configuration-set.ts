import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetRouter = t.router({
  getActionDeleteConfigurationSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationSetName: Schema.String,
          Action: Schema.Literal('DeleteConfigurationSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteConfigurationSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
