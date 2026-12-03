import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateFleetRequestSchema, AssociateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceAssociateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceAssociateFleet: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
