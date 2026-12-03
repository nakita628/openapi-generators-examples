import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFleetRequestSchema, DeleteFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteFleet: t.procedure
    .input(DeleteFleetRequestSchema)
    .output(DeleteFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
