import { initTRPC, TRPCError } from '@trpc/server'
import { ListHapgsRequestSchema, ListHapgsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListHapgsRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListHapgs: t.procedure
    .input(ListHapgsRequestSchema)
    .output(ListHapgsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
