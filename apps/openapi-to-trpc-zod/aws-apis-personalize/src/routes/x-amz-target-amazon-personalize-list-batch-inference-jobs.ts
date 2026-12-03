import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListBatchInferenceJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListBatchInferenceJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListBatchInferenceJobs: t.procedure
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
                  'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBatchInferenceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
