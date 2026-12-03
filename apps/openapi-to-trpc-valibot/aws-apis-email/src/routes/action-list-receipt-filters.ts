import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListReceiptFiltersRouter = t.router({
  getActionListReceiptFilters: t.procedure
    .input(v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListReceiptFilters: t.procedure
    .input(v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
