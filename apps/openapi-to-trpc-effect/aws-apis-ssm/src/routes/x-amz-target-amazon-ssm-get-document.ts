import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDocumentRequestSchema, GetDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetDocumentRouter = t.router({
  postXAmzTargetAmazonSSMGetDocument: t.procedure
    .input(Schema.toStandardSchemaV1(GetDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDocumentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
