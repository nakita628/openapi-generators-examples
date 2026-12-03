import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationIdSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNatGatewayRouter = t.router({
  getActionCreateNatGateway: t.procedure
    .input(
      z.object({
        AllocationId: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        SubnetId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ConnectivityType: z.enum(['private', 'public']).exactOptional(),
        PrivateIpAddress: z.string().exactOptional(),
        SecondaryAllocationId: z.array(z.intersection(AllocationIdSchema, z.any())).exactOptional(),
        SecondaryPrivateIpAddress: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        SecondaryPrivateIpAddressCount: z.int().min(1).max(7).exactOptional(),
        Action: z.literal('CreateNatGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNatGateway: t.procedure
    .input(z.object({ Action: z.literal('CreateNatGateway'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
