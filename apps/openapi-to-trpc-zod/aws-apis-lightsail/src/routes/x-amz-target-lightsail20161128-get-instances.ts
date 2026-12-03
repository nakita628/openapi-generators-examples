import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstancesRequestSchema, GetInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstancesRouter = t.router({
  postXAmzTargetLightsail20161128GetInstances: t.procedure
    .input(GetInstancesRequestSchema)
    .output(GetInstancesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
