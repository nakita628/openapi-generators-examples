import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHapgRequestSchema, DeleteHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDeleteHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDeleteHapg: t.procedure
    .input(DeleteHapgRequestSchema)
    .output(DeleteHapgResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
