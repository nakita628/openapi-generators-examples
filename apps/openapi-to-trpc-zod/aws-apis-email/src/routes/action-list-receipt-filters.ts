import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListReceiptFiltersRouter = t.router({
  getActionListReceiptFilters: t.procedure
    .input(z.object({ Action: z.literal('ListReceiptFilters'), Version: z.literal('2010-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListReceiptFilters: t.procedure
    .input(z.object({ Action: z.literal('ListReceiptFilters'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
