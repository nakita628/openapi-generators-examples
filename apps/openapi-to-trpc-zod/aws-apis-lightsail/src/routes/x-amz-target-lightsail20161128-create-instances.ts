import { initTRPC, TRPCError } from '@trpc/server'
import { CreateInstancesRequestSchema, CreateInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateInstancesRouter = t.router({
  postXAmzTargetLightsail20161128CreateInstances: t.procedure
    .input(CreateInstancesRequestSchema)
    .output(CreateInstancesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
