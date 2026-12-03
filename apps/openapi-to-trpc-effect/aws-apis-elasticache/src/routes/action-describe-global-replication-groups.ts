import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeGlobalReplicationGroupsRouter = t.router({
  getActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalReplicationGroupId: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          ShowMemberInfo: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeGlobalReplicationGroups'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeGlobalReplicationGroups'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
