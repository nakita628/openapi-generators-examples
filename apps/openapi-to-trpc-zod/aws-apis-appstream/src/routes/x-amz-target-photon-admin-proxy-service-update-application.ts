import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateApplicationRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateApplication: t.procedure
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
