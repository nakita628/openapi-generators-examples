import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteApplicationRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteApplication: t.procedure
    .input(DeleteApplicationRequestSchema)
    .output(DeleteApplicationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
