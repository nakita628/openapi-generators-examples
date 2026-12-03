import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteReceiptFilterRouter = t.router({
  getActionDeleteReceiptFilter: t.procedure
    .input(
      z.object({
        FilterName: z.string(),
        Action: z.literal('DeleteReceiptFilter'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptFilter: t.procedure
    .input(z.object({ Action: z.literal('DeleteReceiptFilter'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
