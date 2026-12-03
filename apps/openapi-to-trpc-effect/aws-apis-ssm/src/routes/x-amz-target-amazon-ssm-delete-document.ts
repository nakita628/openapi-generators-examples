import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDocumentRequestSchema, DeleteDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteDocumentRouter = t.router({
  postXAmzTargetAmazonSSMDeleteDocument: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDocumentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
