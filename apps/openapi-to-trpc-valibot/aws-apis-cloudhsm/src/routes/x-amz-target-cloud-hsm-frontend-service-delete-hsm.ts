import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHsmRequestSchema, DeleteHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDeleteHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDeleteHsm: t.procedure
    .input(DeleteHsmRequestSchema)
    .output(DeleteHsmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
