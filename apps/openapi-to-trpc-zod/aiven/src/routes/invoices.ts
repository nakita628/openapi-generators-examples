import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InvoiceGetResponseSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesInvoiceNumber: t.procedure
    .input(z.object({ invoice_number: z.string() }))
    .output(InvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
