import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADeletePermissionRouter = t.router({
  postXAmzTargetACMPrivateCADeletePermission: t.procedure
    .input(DeletePermissionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
