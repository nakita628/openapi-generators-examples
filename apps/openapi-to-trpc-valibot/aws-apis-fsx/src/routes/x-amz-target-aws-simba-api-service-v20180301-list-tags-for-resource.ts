import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, ResourceARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResource: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the Amazon FSx resource that will have its tags listed.'),
          ),
        ]),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
