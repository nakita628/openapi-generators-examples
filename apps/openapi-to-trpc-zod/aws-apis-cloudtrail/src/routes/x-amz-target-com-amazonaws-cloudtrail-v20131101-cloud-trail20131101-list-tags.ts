import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsResponseSchema, ResourceIdListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTags: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        ResourceIdList: z.intersection(
          ResourceIdListSchema,
          z
            .any()
            .meta({
              description:
                'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
            }),
        ),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
