import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCACreatePermissionRouter = t.router({
  postXAmzTargetACMPrivateCACreatePermission: t.procedure
    .input(CreatePermissionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
