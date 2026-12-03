import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignPrivateIpAddressesRouter = t.router({
  getActionAssignPrivateIpAddresses: t.procedure
    .input(
      z.object({
        AllowReassignment: z.boolean().exactOptional(),
        NetworkInterfaceId: z.string(),
        PrivateIpAddress: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        SecondaryPrivateIpAddressCount: z.int().exactOptional(),
        Ipv4Prefix: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Ipv4PrefixCount: z.int().exactOptional(),
        Action: z.literal('AssignPrivateIpAddresses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignPrivateIpAddresses: t.procedure
    .input(
      z.object({ Action: z.literal('AssignPrivateIpAddresses'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
