import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountLineItemEntitySchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoices: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(AccountLineItemEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AccountLineItemEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
