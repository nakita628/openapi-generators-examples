import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HyperParameterTuningJobSortByOptionsSchema,
  HyperParameterTuningJobStatusSchema,
  ListHyperParameterTuningJobsResponseSchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHyperParameterTuningJobsRouter = t.router({
  postXAmzTargetSageMakerListHyperParameterTuningJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            HyperParameterTuningJobSortByOptionsSchema,
            z
              .any()
              .meta({
                description: 'The field to sort results by. The default is <code>Name</code>.',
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
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only tuning jobs that were created after the specified time.',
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
                  'A filter that returns only tuning jobs that were created before the specified time.',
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
                  'A filter that returns only tuning jobs that were modified after the specified time.',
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
                  'A filter that returns only tuning jobs that were modified before the specified time.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            HyperParameterTuningJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only tuning jobs with the specified status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListHyperParameterTuningJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
