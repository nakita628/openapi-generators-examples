import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, TaggableResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTagsForResourceRouter = t.router({
  postXAmzTargetFmrsServiceListTagsForResource: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          TaggableResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
