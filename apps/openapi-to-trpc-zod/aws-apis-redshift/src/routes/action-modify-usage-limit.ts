import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyUsageLimitRouter = t.router({
  getActionModifyUsageLimit: t.procedure
    .input(
      z.object({
        UsageLimitId: z.string().max(2147483647),
        Amount: z.int().exactOptional(),
        BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
        Action: z.literal('ModifyUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUsageLimit: t.procedure
    .input(z.object({ Action: z.literal('ModifyUsageLimit'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
