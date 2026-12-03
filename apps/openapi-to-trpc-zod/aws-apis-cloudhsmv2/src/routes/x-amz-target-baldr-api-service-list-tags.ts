import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceListTagsRouter = t.router({
  postXAmzTargetBaldrApiServiceListTags: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
            }),
        ),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
