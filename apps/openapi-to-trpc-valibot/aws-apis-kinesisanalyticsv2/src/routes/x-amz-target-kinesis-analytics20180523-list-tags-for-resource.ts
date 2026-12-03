import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListTagsForResourceRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListTagsForResource: t.procedure
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
