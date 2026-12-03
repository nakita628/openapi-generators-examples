import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateFleetRequestSchema, DisassociateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisassociateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDisassociateFleet: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
