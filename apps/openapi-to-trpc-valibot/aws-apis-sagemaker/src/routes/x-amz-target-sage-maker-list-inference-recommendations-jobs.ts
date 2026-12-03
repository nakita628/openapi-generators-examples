import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListInferenceRecommendationsJobsResponseSchema,
  ListInferenceRecommendationsJobsSortBySchema,
  NameContainsSchema,
  RecommendationJobStatusSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListInferenceRecommendationsJobsRouter = t.router({
  postXAmzTargetSageMakerListInferenceRecommendationsJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only jobs created after the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only jobs created before the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only jobs that were last modified after the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only jobs that were last modified before the specified time (timestamp).',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the job name. This filter returns only recommendations whose name contains the specified string.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            RecommendationJobStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that retrieves only inference recommendations jobs with a specific status.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ListInferenceRecommendationsJobsSortBySchema,
            v.pipe(v.any(), v.description('The parameter by which to sort the results.')),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('The sort order for the results.')),
          ]),
        }),
      ),
    )
    .output(ListInferenceRecommendationsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
