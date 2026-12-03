import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyInstancePlacementRouter = t.router({
  getActionModifyInstancePlacement: t.procedure
    .input(
      z.object({
        Affinity: z.enum(['default', 'host']).exactOptional(),
        GroupName: z.string().exactOptional(),
        HostId: z.string().exactOptional(),
        InstanceId: z.string(),
        Tenancy: z.enum(['dedicated', 'host']).exactOptional(),
        PartitionNumber: z.int().exactOptional(),
        HostResourceGroupArn: z.string().exactOptional(),
        GroupId: z.string().exactOptional(),
        Action: z.literal('ModifyInstancePlacement'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstancePlacement: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyInstancePlacement'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
