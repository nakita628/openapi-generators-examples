import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeVpcAttributeRouter = t.router({
  getActionDescribeVpcAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attribute: Schema.Literals([
            'enableDnsSupport',
            'enableDnsHostnames',
            'enableNetworkAddressUsageMetrics',
          ]),
          VpcId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeVpcAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeVpcAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
