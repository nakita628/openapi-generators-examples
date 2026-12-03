import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteUsageLimitRouter = t.router({
  getActionDeleteUsageLimit: t.procedure
    .input(
      z.object({
        UsageLimitId: z.string().max(2147483647),
        Action: z.literal('DeleteUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUsageLimit: t.procedure
    .input(z.object({ Action: z.literal('DeleteUsageLimit'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
