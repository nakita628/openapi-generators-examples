import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBucketRequestSchema, DeleteBucketResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteBucketRouter = t.router({
  postXAmzTargetLightsail20161128DeleteBucket: t.procedure
    .input(DeleteBucketRequestSchema)
    .output(DeleteBucketResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
