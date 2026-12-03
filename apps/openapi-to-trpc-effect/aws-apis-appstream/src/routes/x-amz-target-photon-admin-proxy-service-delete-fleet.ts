import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFleetRequestSchema, DeleteFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteFleet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
