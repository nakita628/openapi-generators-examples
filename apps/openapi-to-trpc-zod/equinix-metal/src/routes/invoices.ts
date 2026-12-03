import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InvoiceSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
