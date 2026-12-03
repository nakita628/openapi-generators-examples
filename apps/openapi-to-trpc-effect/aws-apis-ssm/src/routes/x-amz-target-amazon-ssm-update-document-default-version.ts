import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDocumentDefaultVersionRequestSchema,
  UpdateDocumentDefaultVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateDocumentDefaultVersionRouter = t.router({
  postXAmzTargetAmazonSSMUpdateDocumentDefaultVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDocumentDefaultVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDocumentDefaultVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
