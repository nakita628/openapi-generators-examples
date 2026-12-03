import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetAssociatedIpv6PoolCidrsRouter = t.router({
  getActionGetAssociatedIpv6PoolCidrs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PoolId: Schema.String,
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('GetAssociatedIpv6PoolCidrs'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAssociatedIpv6PoolCidrs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('GetAssociatedIpv6PoolCidrs'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
