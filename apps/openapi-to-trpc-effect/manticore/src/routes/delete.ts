import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDocumentRequestSchema, DeleteResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRouter = t.router({
  postDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
