import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateFleetRequestSchema, DisassociateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisassociateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDisassociateFleet: t.procedure
    .input(DisassociateFleetRequestSchema)
    .output(DisassociateFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
