import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InvoiceGetResponseSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesInvoiceNumber: t.procedure
    .input(v.object({ invoice_number: v.string() }))
    .output(InvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
