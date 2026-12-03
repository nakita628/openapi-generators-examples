import { initTRPC, TRPCError } from '@trpc/server'
import { SetPermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218SetPermissionRouter = t.router({
  postXAmzTargetOpsWorks20130218SetPermission: t.procedure
    .input(SetPermissionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
