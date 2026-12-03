import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResourceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResource: t.procedure
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
