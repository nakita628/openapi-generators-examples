import { initTRPC, TRPCError } from '@trpc/server'
import { GetBucketBundlesRequestSchema, GetBucketBundlesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetBucketBundles: t.procedure
    .input(GetBucketBundlesRequestSchema)
    .output(GetBucketBundlesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
