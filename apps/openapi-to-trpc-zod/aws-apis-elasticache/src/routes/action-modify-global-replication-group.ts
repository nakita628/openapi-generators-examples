import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyGlobalReplicationGroupRouter = t.router({
  getActionModifyGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        ApplyImmediately: z.boolean(),
        CacheNodeType: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        GlobalReplicationGroupDescription: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.boolean().exactOptional(),
        Action: z.literal('ModifyGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
