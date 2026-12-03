import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs that were last modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs that were last modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the job name. This filter returns only recommendations whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            RecommendationJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that retrieves only inference recommendations jobs with a specific status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListInferenceRecommendationsJobsSortBySchema,
            z.any().meta({ description: 'The parameter by which to sort the results.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The sort order for the results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceRecommendationsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
