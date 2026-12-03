import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListBatchSegmentJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListBatchSegmentJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListBatchSegmentJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        solutionVersionArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBatchSegmentJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
