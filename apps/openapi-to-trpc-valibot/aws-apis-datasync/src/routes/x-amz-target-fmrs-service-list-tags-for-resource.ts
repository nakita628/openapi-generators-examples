import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, TaggableResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTagsForResourceRouter = t.router({
  postXAmzTargetFmrsServiceListTagsForResource: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceArn: v.intersect([
          TaggableResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
            ),
          ),
        ]),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
