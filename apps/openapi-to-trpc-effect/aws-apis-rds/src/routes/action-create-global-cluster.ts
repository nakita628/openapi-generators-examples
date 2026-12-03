import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateGlobalClusterRouter = t.router({
  getActionCreateGlobalCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalClusterIdentifier: Schema.optionalKey(Schema.String),
          SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
          Engine: Schema.optionalKey(Schema.String),
          EngineVersion: Schema.optionalKey(Schema.String),
          DeletionProtection: Schema.optionalKey(Schema.Boolean),
          DatabaseName: Schema.optionalKey(Schema.String),
          StorageEncrypted: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('CreateGlobalCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateGlobalCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
