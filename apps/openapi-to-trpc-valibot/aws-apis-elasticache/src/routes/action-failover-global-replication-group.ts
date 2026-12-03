import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionFailoverGlobalReplicationGroupRouter = t.router({
  getActionFailoverGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        PrimaryRegion: v.string(),
        PrimaryReplicationGroupId: v.string(),
        Action: v.literal('FailoverGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('FailoverGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
