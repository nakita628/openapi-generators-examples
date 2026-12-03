import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionFailoverGlobalReplicationGroupRouter = t.router({
  getActionFailoverGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        PrimaryRegion: z.string(),
        PrimaryReplicationGroupId: z.string(),
        Action: z.literal('FailoverGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('FailoverGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
