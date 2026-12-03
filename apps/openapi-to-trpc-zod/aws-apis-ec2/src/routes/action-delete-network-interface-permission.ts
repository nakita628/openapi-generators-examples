import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfacePermissionRouter = t.router({
  getActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      z.object({
        NetworkInterfacePermissionId: z.string(),
        Force: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteNetworkInterfacePermission'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteNetworkInterfacePermission'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
