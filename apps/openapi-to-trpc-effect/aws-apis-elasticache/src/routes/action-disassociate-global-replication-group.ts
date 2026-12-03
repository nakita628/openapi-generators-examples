import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisassociateGlobalReplicationGroupRouter = t.router({
  getActionDisassociateGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalReplicationGroupId: Schema.String,
          ReplicationGroupId: Schema.String,
          ReplicationGroupRegion: Schema.String,
          Action: Schema.Literal('DisassociateGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisassociateGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
