import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateOpsMetadataRequestSchema, CreateOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMCreateOpsMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOpsMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateOpsMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
