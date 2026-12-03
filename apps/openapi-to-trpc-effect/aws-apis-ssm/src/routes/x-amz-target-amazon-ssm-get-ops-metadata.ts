import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOpsMetadataRequestSchema, GetOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMGetOpsMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetOpsMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOpsMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
