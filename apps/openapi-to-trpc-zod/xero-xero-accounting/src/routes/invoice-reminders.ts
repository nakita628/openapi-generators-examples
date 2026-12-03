import { initTRPC, TRPCError } from '@trpc/server'
import { InvoiceRemindersSchema } from '../components'

const t = initTRPC.create()

export const InvoiceRemindersRouter = t.router({
  getInvoiceRemindersSettings: t.procedure.output(InvoiceRemindersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
