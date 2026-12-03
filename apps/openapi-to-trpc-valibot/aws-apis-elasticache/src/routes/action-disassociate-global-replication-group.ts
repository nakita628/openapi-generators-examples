import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateGlobalReplicationGroupRouter = t.router({
  getActionDisassociateGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        ReplicationGroupId: v.string(),
        ReplicationGroupRegion: v.string(),
        Action: v.literal('DisassociateGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
