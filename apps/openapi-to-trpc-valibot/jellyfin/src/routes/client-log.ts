import { initTRPC, TRPCError } from '@trpc/server'
import { ClientLogDocumentResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const ClientLogRouter = t.router({
  postClientLogDocument: t.procedure.output(ClientLogDocumentResponseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
