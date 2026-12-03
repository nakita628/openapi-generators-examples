import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema, DeleteUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
