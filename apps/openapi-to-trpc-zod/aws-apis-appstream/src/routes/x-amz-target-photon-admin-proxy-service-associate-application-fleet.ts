import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateApplicationFleetRequestSchema,
  AssociateApplicationFleetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet: t.procedure
    .input(AssociateApplicationFleetRequestSchema)
    .output(AssociateApplicationFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
