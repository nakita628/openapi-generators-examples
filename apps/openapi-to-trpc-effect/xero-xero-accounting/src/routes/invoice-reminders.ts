import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvoiceRemindersSchema } from '../components'

const t = initTRPC.create()

export const InvoiceRemindersRouter = t.router({
  getInvoiceRemindersSettings: t.procedure
    .output(Schema.toStandardSchemaV1(InvoiceRemindersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
