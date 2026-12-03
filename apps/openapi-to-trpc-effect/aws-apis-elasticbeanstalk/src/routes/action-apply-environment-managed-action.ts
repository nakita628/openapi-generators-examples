import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionApplyEnvironmentManagedActionRouter = t.router({
  getActionApplyEnvironmentManagedAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentName: Schema.optionalKey(Schema.String),
          EnvironmentId: Schema.optionalKey(Schema.String),
          ActionId: Schema.String,
          Action: Schema.Literal('ApplyEnvironmentManagedAction'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyEnvironmentManagedAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ApplyEnvironmentManagedAction'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
