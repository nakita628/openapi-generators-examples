import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyGlobalClusterRouter = t.router({
  getActionModifyGlobalCluster: t.procedure
    .input(
      v.object({
        GlobalClusterIdentifier: v.optional(v.string()),
        NewGlobalClusterIdentifier: v.optional(v.string()),
        DeletionProtection: v.optional(v.boolean()),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(v.boolean()),
        Action: v.literal('ModifyGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalCluster: t.procedure
    .input(v.object({ Action: v.literal('ModifyGlobalCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
