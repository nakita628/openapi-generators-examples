import { initTRPC, TRPCError } from '@trpc/server'
import { GetConfigRequestSchema, GetConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceGetConfigRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceGetConfig: t.procedure
    .input(GetConfigRequestSchema)
    .output(GetConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
