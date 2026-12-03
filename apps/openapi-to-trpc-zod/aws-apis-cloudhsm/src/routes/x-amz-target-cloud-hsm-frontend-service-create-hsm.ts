import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHsmRequestSchema, CreateHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceCreateHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceCreateHsm: t.procedure
    .input(CreateHsmRequestSchema)
    .output(CreateHsmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
