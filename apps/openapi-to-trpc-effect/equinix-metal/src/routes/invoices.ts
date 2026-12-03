import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvoiceSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
