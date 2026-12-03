import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateOpsMetadataRequestSchema, UpdateOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMUpdateOpsMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateOpsMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateOpsMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
