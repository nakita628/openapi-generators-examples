import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteReceiptFilterRouter = t.router({
  getActionDeleteReceiptFilter: t.procedure
    .input(
      v.object({
        FilterName: v.string(),
        Action: v.literal('DeleteReceiptFilter'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptFilter: t.procedure
    .input(v.object({ Action: v.literal('DeleteReceiptFilter'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
