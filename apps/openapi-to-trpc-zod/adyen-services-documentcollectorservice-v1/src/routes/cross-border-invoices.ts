import { initTRPC, TRPCError } from '@trpc/server'
import { DocumentUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const crossBorderInvoicesRouter = t.router({
  postCrossBorderInvoices: t.procedure.output(DocumentUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
