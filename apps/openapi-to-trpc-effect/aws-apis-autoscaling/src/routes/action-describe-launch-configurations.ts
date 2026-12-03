import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchConfigurationsRouter = t.router({
  getActionDescribeLaunchConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LaunchConfigurationNames: Schema.optionalKey(Schema.Array(XmlStringMaxLen255Schema)),
          NextToken: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('DescribeLaunchConfigurations'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeLaunchConfigurations'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
