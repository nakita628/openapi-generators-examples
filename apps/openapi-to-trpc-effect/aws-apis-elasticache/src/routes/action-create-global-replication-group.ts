import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateGlobalReplicationGroupRouter = t.router({
  getActionCreateGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalReplicationGroupIdSuffix: Schema.String,
          GlobalReplicationGroupDescription: Schema.optionalKey(Schema.String),
          PrimaryReplicationGroupId: Schema.String,
          Action: Schema.Literal('CreateGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
