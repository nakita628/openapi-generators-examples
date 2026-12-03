import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteOpsMetadataRequestSchema, DeleteOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMDeleteOpsMetadata: t.procedure
    .input(DeleteOpsMetadataRequestSchema)
    .output(DeleteOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
