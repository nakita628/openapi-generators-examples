import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDocumentRequestSchema, UpdateDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateDocumentRouter = t.router({
  postXAmzTargetAmazonSSMUpdateDocument: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDocumentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
