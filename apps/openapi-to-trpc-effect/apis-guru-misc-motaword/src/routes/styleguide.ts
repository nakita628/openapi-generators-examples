import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountStyleGuideUploadRequestSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const styleguideRouter = t.router({
  getStyleguide: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStyleguide: t.procedure
    .input(Schema.toStandardSchemaV1(AccountStyleGuideUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
