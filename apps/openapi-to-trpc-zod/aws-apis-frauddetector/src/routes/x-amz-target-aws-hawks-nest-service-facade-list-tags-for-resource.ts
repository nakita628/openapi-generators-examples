import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FraudDetectorArnSchema, ListTagsForResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeListTagsForResourceRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeListTagsForResource: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceARN: z.intersection(
          FraudDetectorArnSchema,
          z
            .any()
            .meta({
              description: 'The ARN that specifies the resource whose tags you want to list.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
