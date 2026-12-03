import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyGlobalReplicationGroupRouter = t.router({
  getActionModifyGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalReplicationGroupId: Schema.String,
          ApplyImmediately: Schema.Boolean,
          CacheNodeType: Schema.optionalKey(Schema.String),
          EngineVersion: Schema.optionalKey(Schema.String),
          CacheParameterGroupName: Schema.optionalKey(Schema.String),
          GlobalReplicationGroupDescription: Schema.optionalKey(Schema.String),
          AutomaticFailoverEnabled: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
