import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListBatchInferenceJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListBatchInferenceJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListBatchInferenceJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          solutionVersionArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListBatchInferenceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
