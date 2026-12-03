import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateNetworkInterfacePermissionRouter = t.router({
  getActionCreateNetworkInterfacePermission: t.procedure
    .input(
      v.object({
        NetworkInterfaceId: v.string(),
        AwsAccountId: v.optional(v.string()),
        AwsService: v.optional(v.string()),
        Permission: v.picklist(['INSTANCE-ATTACH', 'EIP-ASSOCIATE']),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateNetworkInterfacePermission'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterfacePermission: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateNetworkInterfacePermission'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
