import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetBatchPredictionJobsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          jobId: v.intersect([
            IdentifierSchema,
            v.pipe(
              v.any(),
              v.description('The batch prediction job for which to get the details.'),
            ),
          ]),
        }),
      ),
    )
    .output(GetBatchPredictionJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
