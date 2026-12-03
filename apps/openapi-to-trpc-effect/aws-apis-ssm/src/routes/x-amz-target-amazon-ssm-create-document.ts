import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDocumentRequestSchema, CreateDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateDocumentRouter = t.router({
  postXAmzTargetAmazonSSMCreateDocument: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDocumentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
