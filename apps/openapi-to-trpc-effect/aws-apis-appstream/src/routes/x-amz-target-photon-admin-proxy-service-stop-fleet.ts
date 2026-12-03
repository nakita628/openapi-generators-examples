import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopFleetRequestSchema, StopFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStopFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStopFleet: t.procedure
    .input(Schema.toStandardSchemaV1(StopFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(StopFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
