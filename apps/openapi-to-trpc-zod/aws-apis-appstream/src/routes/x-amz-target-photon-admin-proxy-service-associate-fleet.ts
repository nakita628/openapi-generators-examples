import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateFleetRequestSchema, AssociateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceAssociateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceAssociateFleet: t.procedure
    .input(AssociateFleetRequestSchema)
    .output(AssociateFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
