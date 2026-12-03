import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FraudDetectorArnSchema, ListTagsForResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeListTagsForResourceRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeListTagsForResource: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceARN: v.intersect([
          FraudDetectorArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN that specifies the resource whose tags you want to list.'),
          ),
        ]),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
