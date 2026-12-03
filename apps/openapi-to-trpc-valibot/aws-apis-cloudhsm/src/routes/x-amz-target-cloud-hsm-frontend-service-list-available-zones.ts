import { initTRPC, TRPCError } from '@trpc/server'
import { ListAvailableZonesRequestSchema, ListAvailableZonesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListAvailableZonesRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListAvailableZones: t.procedure
    .input(ListAvailableZonesRequestSchema)
    .output(ListAvailableZonesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
