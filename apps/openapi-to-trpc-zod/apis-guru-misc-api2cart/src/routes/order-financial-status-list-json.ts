import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const orderFinancialStatusListJsonRouter = t.router({
  getOrderFinancialStatusListJson: t.procedure
    .output(
      z.object({
        result: z
          .object({
            order_financial_statuses: z
              .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
