import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateOpsMetadataRequestSchema, UpdateOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMUpdateOpsMetadata: t.procedure
    .input(UpdateOpsMetadataRequestSchema)
    .output(UpdateOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
