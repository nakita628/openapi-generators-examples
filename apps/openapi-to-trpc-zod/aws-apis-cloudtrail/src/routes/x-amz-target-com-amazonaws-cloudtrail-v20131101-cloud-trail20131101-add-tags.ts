import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsRequestSchema, AddTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101AddTagsRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101AddTags: t.procedure
    .input(AddTagsRequestSchema)
    .output(AddTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
