import { initTRPC, TRPCError } from '@trpc/server'
import { StartFleetRequestSchema, StartFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStartFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStartFleet: t.procedure
    .input(StartFleetRequestSchema)
    .output(StartFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
