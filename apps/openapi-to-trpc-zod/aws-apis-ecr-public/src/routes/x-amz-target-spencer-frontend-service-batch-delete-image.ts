import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDeleteImageRequestSchema, BatchDeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceBatchDeleteImageRouter = t.router({
  postXAmzTargetSpencerFrontendServiceBatchDeleteImage: t.procedure
    .input(BatchDeleteImageRequestSchema)
    .output(BatchDeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
