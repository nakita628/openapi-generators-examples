import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveTagsRequestSchema, RemoveTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTagsRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTags: t.procedure
      .input(RemoveTagsRequestSchema)
      .output(RemoveTagsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
