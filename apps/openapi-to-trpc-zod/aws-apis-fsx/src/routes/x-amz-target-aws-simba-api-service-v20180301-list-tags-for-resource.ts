import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, ResourceARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResource: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceARN: z.intersection(
          ResourceARNSchema,
          z
            .any()
            .meta({
              description: 'The ARN of the Amazon FSx resource that will have its tags listed.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
