import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountGlossaryUploadRequestSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGlossary: t.procedure
    .input(Schema.toStandardSchemaV1(AccountGlossaryUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
