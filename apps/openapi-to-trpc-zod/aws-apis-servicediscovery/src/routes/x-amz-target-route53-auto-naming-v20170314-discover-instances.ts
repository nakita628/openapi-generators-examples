import { initTRPC, TRPCError } from '@trpc/server'
import { DiscoverInstancesRequestSchema, DiscoverInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DiscoverInstancesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DiscoverInstances: t.procedure
    .input(DiscoverInstancesRequestSchema)
    .output(DiscoverInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
