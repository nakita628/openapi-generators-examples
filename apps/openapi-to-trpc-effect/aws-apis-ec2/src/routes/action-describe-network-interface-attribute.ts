import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeNetworkInterfaceAttributeRouter = t.router({
  getActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attribute: Schema.optionalKey(
            Schema.Literals(['description', 'groupSet', 'sourceDestCheck', 'attachment']),
          ),
          DryRun: Schema.optionalKey(Schema.Boolean),
          NetworkInterfaceId: Schema.String,
          Action: Schema.Literal('DescribeNetworkInterfaceAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeNetworkInterfaceAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
