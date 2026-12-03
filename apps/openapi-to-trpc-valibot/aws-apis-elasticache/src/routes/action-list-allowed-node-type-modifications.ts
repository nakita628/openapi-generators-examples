import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListAllowedNodeTypeModificationsRouter = t.router({
  getActionListAllowedNodeTypeModifications: t.procedure
    .input(
      v.object({
        CacheClusterId: v.optional(v.string()),
        ReplicationGroupId: v.optional(v.string()),
        Action: v.literal('ListAllowedNodeTypeModifications'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListAllowedNodeTypeModifications: t.procedure
    .input(
      v.object({
        Action: v.literal('ListAllowedNodeTypeModifications'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
