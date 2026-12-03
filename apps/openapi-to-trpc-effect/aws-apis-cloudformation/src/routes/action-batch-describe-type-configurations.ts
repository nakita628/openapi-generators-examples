import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TypeConfigurationIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDescribeTypeConfigurationsRouter = t.router({
  getActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TypeConfigurationIdentifiers: Schema.Array(TypeConfigurationIdentifierSchema).check(
            Schema.isMinLength(1),
          ),
          Action: Schema.Literal('BatchDescribeTypeConfigurations'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('BatchDescribeTypeConfigurations'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
