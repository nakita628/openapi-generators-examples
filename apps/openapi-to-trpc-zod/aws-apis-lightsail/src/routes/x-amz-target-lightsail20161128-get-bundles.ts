import { initTRPC, TRPCError } from '@trpc/server'
import { GetBundlesRequestSchema, GetBundlesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetBundles: t.procedure
    .input(GetBundlesRequestSchema)
    .output(GetBundlesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
