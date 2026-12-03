import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListTagsForResourceRouter = t.router({
  postXAmzTargetCodePipeline20150709ListTagsForResource: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the resource to get tags for.'),
          ),
        ]),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
