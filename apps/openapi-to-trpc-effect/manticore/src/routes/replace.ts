import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InsertDocumentRequestSchema, SuccessResponseSchema } from '../components'

const t = initTRPC.create()

export const replaceRouter = t.router({
  postReplace: t.procedure
    .input(Schema.toStandardSchemaV1(InsertDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
