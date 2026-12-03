import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListBatchSegmentJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListBatchSegmentJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListBatchSegmentJobs: t.procedure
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
                'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListBatchSegmentJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
