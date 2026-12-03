import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceMessageSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ListTagsForResourceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ListTagsForResource: t.procedure
    .input(ListTagsForResourceMessageSchema)
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
