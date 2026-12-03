import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LabelingJobStatusSchema,
  ListLabelingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListLabelingJobsRouter = t.router({
  postXAmzTargetSageMakerListLabelingJobs: t.procedure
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
                  'A filter that returns only labeling jobs created after the specified time (timestamp).',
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
                  'A filter that returns only labeling jobs created before the specified time (timestamp).',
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
                  'A filter that returns only labeling jobs modified after the specified time (timestamp).',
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
                  'A filter that returns only labeling jobs modified before the specified time (timestamp).',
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
                  'A string in the labeling job name. This filter returns only labeling jobs whose name contains the specified string.',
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
        StatusEquals: z
          .intersection(
            LabelingJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that retrieves only labeling jobs with a specific status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLabelingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
