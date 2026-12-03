import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDocumentMetadataRequestSchema,
  UpdateDocumentMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateDocumentMetadataRouter = t.router({
  postXAmzTargetAmazonSSMUpdateDocumentMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDocumentMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDocumentMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
