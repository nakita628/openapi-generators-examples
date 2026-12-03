import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLunaClientRequestSchema, DescribeLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDescribeLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDescribeLunaClient: t.procedure
    .input(DescribeLunaClientRequestSchema)
    .output(DescribeLunaClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
