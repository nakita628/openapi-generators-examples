import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfacePermissionRouter = t.router({
  getActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      v.object({
        NetworkInterfacePermissionId: v.string(),
        Force: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteNetworkInterfacePermission'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteNetworkInterfacePermission'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
