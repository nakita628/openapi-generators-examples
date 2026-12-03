import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAvailableZonesRequestSchema, ListAvailableZonesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListAvailableZonesRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListAvailableZones: t.procedure
    .input(Schema.toStandardSchemaV1(ListAvailableZonesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAvailableZonesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
