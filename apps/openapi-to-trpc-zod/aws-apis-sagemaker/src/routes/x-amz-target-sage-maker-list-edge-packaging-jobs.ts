import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EdgePackagingJobStatusSchema,
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEdgePackagingJobsRouter = t.router({
  postXAmzTargetSageMakerListEdgePackagingJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'Select jobs where the job was created after specified time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Select jobs where the job was created before specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'Select jobs where the job was updated after specified time.' }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Select jobs where the job was updated before specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Filter for jobs containing this name in their packaging job name.',
              }),
          )
          .exactOptional(),
        ModelNameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({ description: 'Filter for jobs where the model name contains this string.' }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            EdgePackagingJobStatusSchema,
            z.any().meta({ description: 'The job status to filter for.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListEdgePackagingJobsSortBySchema,
            z.any().meta({ description: 'Use to specify what column to sort by.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'What direction to sort by.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEdgePackagingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
