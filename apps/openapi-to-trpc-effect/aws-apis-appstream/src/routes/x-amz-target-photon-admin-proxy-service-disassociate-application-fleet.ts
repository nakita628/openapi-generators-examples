import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateApplicationFleetRequestSchema,
  DisassociateApplicationFleetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateApplicationFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateApplicationFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
