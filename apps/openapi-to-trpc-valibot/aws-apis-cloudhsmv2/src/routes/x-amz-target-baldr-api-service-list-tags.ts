import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceListTagsRouter = t.router({
  postXAmzTargetBaldrApiServiceListTags: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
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
