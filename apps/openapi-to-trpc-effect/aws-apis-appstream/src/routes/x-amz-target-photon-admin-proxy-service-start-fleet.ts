import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFleetRequestSchema, StartFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStartFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStartFleet: t.procedure
    .input(Schema.toStandardSchemaV1(StartFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
