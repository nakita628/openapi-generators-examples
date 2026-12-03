import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsRequestSchema, ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3ListTagsRouter = t.router({
  postXAmzTargetAmazonDAXV3ListTags: t.procedure
    .input(ListTagsRequestSchema)
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
