import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateGlobalReplicationGroupRouter = t.router({
  getActionCreateGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupIdSuffix: z.string(),
        GlobalReplicationGroupDescription: z.string().exactOptional(),
        PrimaryReplicationGroupId: z.string(),
        Action: z.literal('CreateGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
