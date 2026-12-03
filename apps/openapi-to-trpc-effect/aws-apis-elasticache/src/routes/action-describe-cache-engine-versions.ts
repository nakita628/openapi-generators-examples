import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeCacheEngineVersionsRouter = t.router({
  getActionDescribeCacheEngineVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.optionalKey(Schema.String),
          EngineVersion: Schema.optionalKey(Schema.String),
          CacheParameterGroupFamily: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          DefaultOnly: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeCacheEngineVersions'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheEngineVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeCacheEngineVersions'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
