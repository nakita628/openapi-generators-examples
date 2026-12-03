import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteGlobalReplicationGroupRouter = t.router({
  getActionDeleteGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        RetainPrimaryReplicationGroup: z.boolean(),
        Action: z.literal('DeleteGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
