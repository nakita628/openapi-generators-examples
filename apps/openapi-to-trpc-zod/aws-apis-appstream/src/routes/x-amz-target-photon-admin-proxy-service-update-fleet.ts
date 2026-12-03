import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFleetRequestSchema, UpdateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateFleet: t.procedure
    .input(UpdateFleetRequestSchema)
    .output(UpdateFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
