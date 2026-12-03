import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyHapgRequestSchema, ModifyHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceModifyHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceModifyHapg: t.procedure
    .input(ModifyHapgRequestSchema)
    .output(ModifyHapgResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
