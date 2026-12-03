import { initTRPC, TRPCError } from '@trpc/server'
import { ListHubsRequestSchema, ListHubsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHubsRouter = t.router({
  postXAmzTargetSageMakerListHubs: t.procedure
    .input(ListHubsRequestSchema)
    .output(ListHubsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
