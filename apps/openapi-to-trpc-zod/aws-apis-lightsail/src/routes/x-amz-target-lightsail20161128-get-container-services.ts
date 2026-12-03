import { initTRPC, TRPCError } from '@trpc/server'
import { ContainerServicesListResultSchema, GetContainerServicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServicesRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServices: t.procedure
    .input(GetContainerServicesRequestSchema)
    .output(ContainerServicesListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
