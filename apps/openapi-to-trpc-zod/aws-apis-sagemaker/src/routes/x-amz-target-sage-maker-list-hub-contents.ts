import { initTRPC, TRPCError } from '@trpc/server'
import { ListHubContentsRequestSchema, ListHubContentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHubContentsRouter = t.router({
  postXAmzTargetSageMakerListHubContents: t.procedure
    .input(ListHubContentsRequestSchema)
    .output(ListHubContentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
