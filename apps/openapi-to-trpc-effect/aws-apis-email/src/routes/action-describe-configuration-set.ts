import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfigurationSetAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationSetRouter = t.router({
  getActionDescribeConfigurationSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationSetName: Schema.String,
          ConfigurationSetAttributeNames: Schema.optionalKey(
            Schema.Array(ConfigurationSetAttributeSchema),
          ),
          Action: Schema.Literal('DescribeConfigurationSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeConfigurationSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
