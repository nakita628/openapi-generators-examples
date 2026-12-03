import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeCacheClustersRouter = t.router({
  getActionDescribeCacheClusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CacheClusterId: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          ShowCacheNodeInfo: Schema.optionalKey(Schema.Boolean),
          ShowCacheClustersNotInReplicationGroups: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeCacheClusters'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheClusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeCacheClusters'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
