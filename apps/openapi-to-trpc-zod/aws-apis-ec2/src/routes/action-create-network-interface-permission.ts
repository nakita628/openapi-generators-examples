import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateNetworkInterfacePermissionRouter = t.router({
  getActionCreateNetworkInterfacePermission: t.procedure
    .input(
      z.object({
        NetworkInterfaceId: z.string(),
        AwsAccountId: z.string().exactOptional(),
        AwsService: z.string().exactOptional(),
        Permission: z.enum(['INSTANCE-ATTACH', 'EIP-ASSOCIATE']),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateNetworkInterfacePermission'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterfacePermission: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateNetworkInterfacePermission'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
