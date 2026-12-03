import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBucketRequestSchema, UpdateBucketResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateBucketRouter = t.router({
  postXAmzTargetLightsail20161128UpdateBucket: t.procedure
    .input(UpdateBucketRequestSchema)
    .output(UpdateBucketResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
