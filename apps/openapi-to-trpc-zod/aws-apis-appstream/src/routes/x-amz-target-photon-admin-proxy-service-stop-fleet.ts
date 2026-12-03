import { initTRPC, TRPCError } from '@trpc/server'
import { StopFleetRequestSchema, StopFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStopFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStopFleet: t.procedure
    .input(StopFleetRequestSchema)
    .output(StopFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
