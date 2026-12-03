import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateAddressRouter = t.router({
  getActionAllocateAddress: t.procedure
    .input(
      z.object({
        Domain: z.enum(['vpc', 'standard']).exactOptional(),
        Address: z.string().exactOptional(),
        PublicIpv4Pool: z.string().exactOptional(),
        NetworkBorderGroup: z.string().exactOptional(),
        CustomerOwnedIpv4Pool: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('AllocateAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateAddress: t.procedure
    .input(z.object({ Action: z.literal('AllocateAddress'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
