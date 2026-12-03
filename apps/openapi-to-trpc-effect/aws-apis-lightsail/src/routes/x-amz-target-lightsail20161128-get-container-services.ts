import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContainerServicesListResultSchema, GetContainerServicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServicesRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServices: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerServicesRequestSchema))
    .output(Schema.toStandardSchemaV1(ContainerServicesListResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
