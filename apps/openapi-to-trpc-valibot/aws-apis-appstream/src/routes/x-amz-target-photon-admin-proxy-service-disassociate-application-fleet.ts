import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateApplicationFleetRequestSchema,
  DisassociateApplicationFleetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet: t.procedure
    .input(DisassociateApplicationFleetRequestSchema)
    .output(DisassociateApplicationFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
