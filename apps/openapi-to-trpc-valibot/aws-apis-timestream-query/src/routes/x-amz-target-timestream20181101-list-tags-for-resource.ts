import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTagsForResourceRouter = t.router({
  postXAmzTargetTimestream20181101ListTagsForResource: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceARN: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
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
