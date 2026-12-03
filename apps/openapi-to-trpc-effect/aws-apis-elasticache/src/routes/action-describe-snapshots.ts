import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeSnapshotsRouter = t.router({
  getActionDescribeSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupId: Schema.optionalKey(Schema.String),
          CacheClusterId: Schema.optionalKey(Schema.String),
          SnapshotName: Schema.optionalKey(Schema.String),
          SnapshotSource: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ShowNodeGroupConfig: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeSnapshots'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeSnapshots'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
