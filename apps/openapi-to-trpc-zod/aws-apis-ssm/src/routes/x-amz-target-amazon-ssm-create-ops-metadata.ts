import { initTRPC, TRPCError } from '@trpc/server'
import { CreateOpsMetadataRequestSchema, CreateOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMCreateOpsMetadata: t.procedure
    .input(CreateOpsMetadataRequestSchema)
    .output(CreateOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
