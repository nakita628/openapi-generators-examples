import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFleetRequestSchema, CreateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateFleet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFleetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
