import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTrainingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobStatusSchema,
  WarmPoolResourceStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrainingJobsRouter = t.router({
  postXAmzTargetSageMakerListTrainingJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs modified before the specified time (timestamp).',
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
                  'A string in the training job name. This filter returns only training jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            TrainingJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that retrieves only training jobs with a specific status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        WarmPoolStatusEquals: z
          .intersection(
            WarmPoolResourceStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that retrieves only training jobs with a specific warm pool status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTrainingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
