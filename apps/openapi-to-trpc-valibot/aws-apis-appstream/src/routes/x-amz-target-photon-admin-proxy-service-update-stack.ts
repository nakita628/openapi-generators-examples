import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateStackRequestSchema, UpdateStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateStack: t.procedure
    .input(UpdateStackRequestSchema)
    .output(UpdateStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
