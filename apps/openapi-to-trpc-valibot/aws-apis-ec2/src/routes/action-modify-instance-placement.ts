import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyInstancePlacementRouter = t.router({
  getActionModifyInstancePlacement: t.procedure
    .input(
      v.object({
        Affinity: v.optional(v.picklist(['default', 'host'])),
        GroupName: v.optional(v.string()),
        HostId: v.optional(v.string()),
        InstanceId: v.string(),
        Tenancy: v.optional(v.picklist(['dedicated', 'host'])),
        PartitionNumber: v.optional(v.pipe(v.number(), v.integer())),
        HostResourceGroupArn: v.optional(v.string()),
        GroupId: v.optional(v.string()),
        Action: v.literal('ModifyInstancePlacement'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstancePlacement: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyInstancePlacement'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
