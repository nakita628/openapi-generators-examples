import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFleetRequestSchema, UpdateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateFleet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
