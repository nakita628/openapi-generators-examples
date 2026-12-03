import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateAddressRouter = t.router({
  getActionAssociateAddress: t.procedure
    .input(
      z.object({
        AllocationId: z.string().exactOptional(),
        InstanceId: z.string().exactOptional(),
        PublicIp: z.string().exactOptional(),
        AllowReassociation: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        PrivateIpAddress: z.string().exactOptional(),
        Action: z.literal('AssociateAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateAddress: t.procedure
    .input(z.object({ Action: z.literal('AssociateAddress'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
