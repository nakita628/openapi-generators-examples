import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeletePublicIpv4PoolRouter = t.router({
  getActionDeletePublicIpv4Pool: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PoolId: z.string(),
        Action: z.literal('DeletePublicIpv4Pool'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePublicIpv4Pool: t.procedure
    .input(
      z.object({ Action: z.literal('DeletePublicIpv4Pool'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
