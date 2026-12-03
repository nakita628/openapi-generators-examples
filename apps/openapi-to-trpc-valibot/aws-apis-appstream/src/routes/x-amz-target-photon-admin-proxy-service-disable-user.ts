import { initTRPC, TRPCError } from '@trpc/server'
import { DisableUserRequestSchema, DisableUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisableUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDisableUser: t.procedure
    .input(DisableUserRequestSchema)
    .output(DisableUserResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
