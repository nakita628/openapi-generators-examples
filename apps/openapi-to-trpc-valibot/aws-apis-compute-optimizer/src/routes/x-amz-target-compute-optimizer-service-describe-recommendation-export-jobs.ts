import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeRecommendationExportJobsResponseSchema,
  JobFiltersSchema,
  JobIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          jobIds: v.intersect([
            JobIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
              ),
            ),
          ]),
          filters: v.intersect([
            JobFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of objects to specify a filter that returns a more specific list of export jobs.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeRecommendationExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
