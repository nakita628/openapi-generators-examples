import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBucketBundleRequestSchema, UpdateBucketBundleResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateBucketBundleRouter = t.router({
  postXAmzTargetLightsail20161128UpdateBucketBundle: t.procedure
    .input(UpdateBucketBundleRequestSchema)
    .output(UpdateBucketBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
