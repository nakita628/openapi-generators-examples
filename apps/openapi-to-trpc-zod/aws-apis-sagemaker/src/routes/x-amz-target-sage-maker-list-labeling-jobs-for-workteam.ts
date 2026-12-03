import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  JobReferenceCodeContainsSchema,
  ListLabelingJobsForWorkteamResponseSchema,
  ListLabelingJobsForWorkteamSortByOptionsSchema,
  SortOrderSchema,
  TimestampSchema,
  WorkteamArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListLabelingJobsForWorkteamRouter = t.router({
  postXAmzTargetSageMakerListLabelingJobsForWorkteam: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkteamArn: z.intersection(
          WorkteamArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the work team for which you want to see labeling jobs for.',
            }),
        ),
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
        JobReferenceCodeContains: z
          .intersection(
            JobReferenceCodeContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A filter the limits jobs to only the ones whose job reference code contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListLabelingJobsForWorkteamSortByOptionsSchema,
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
      }),
    )
    .output(ListLabelingJobsForWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
