import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateApplicationFleetRequestSchema,
  AssociateApplicationFleetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateApplicationFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateApplicationFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
