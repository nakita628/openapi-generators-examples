import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStackRequestSchema, DeleteStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteStack: t.procedure
    .input(DeleteStackRequestSchema)
    .output(DeleteStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
