import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDocumentMetadataRequestSchema,
  UpdateDocumentMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateDocumentMetadataRouter = t.router({
  postXAmzTargetAmazonSSMUpdateDocumentMetadata: t.procedure
    .input(UpdateDocumentMetadataRequestSchema)
    .output(UpdateDocumentMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
