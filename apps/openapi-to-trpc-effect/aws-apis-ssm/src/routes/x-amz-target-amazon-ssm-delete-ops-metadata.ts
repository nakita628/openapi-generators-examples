import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteOpsMetadataRequestSchema, DeleteOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMDeleteOpsMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteOpsMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteOpsMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
