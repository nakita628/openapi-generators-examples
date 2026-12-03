import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignPrivateIpAddressesRouter = t.router({
  getActionUnassignPrivateIpAddresses: t.procedure
    .input(
      z.object({
        NetworkInterfaceId: z.string(),
        PrivateIpAddress: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Ipv4Prefix: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('UnassignPrivateIpAddresses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignPrivateIpAddresses: t.procedure
    .input(
      z.object({
        Action: z.literal('UnassignPrivateIpAddresses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
