import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDeleteImageRequestSchema, BatchDeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImage: t.procedure
    .input(BatchDeleteImageRequestSchema)
    .output(BatchDeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
