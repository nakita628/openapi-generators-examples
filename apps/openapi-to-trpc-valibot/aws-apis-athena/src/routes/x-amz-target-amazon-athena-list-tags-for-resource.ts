import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListTagsForResourceRouter = t.router({
  postXAmzTargetAmazonAthenaListTagsForResource: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceARN: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(v.any(), v.description('Lists the tags for the resource with the specified ARN.')),
        ]),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
