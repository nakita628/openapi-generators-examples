import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAdvertiseByoipCidrRouter = t.router({
  getActionAdvertiseByoipCidr: t.procedure
    .input(
      z.object({
        Cidr: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AdvertiseByoipCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAdvertiseByoipCidr: t.procedure
    .input(z.object({ Action: z.literal('AdvertiseByoipCidr'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
