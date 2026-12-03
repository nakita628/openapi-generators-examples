import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsResponseSchema, ResourceIdListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTags: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        ResourceIdList: v.intersect([
          ResourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
            ),
          ),
        ]),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
