import { initTRPC, TRPCError } from '@trpc/server'
import { ListHsmsRequestSchema, ListHsmsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListHsmsRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListHsms: t.procedure
    .input(ListHsmsRequestSchema)
    .output(ListHsmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
