import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClientLogDocumentResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const ClientLogRouter = t.router({
  postClientLogDocument: t.procedure
    .output(Schema.toStandardSchemaV1(ClientLogDocumentResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
