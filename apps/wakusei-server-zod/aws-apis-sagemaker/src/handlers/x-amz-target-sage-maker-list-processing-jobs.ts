import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListProcessingJobsResponseSchema,
  ProcessingJobStatusSchema,
  SortBySchema,
  SortOrderSchema,
  StringSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListProcessingJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListProcessingJobs',
    description: 'Lists processing jobs that satisfy various filters.',
    successDescription: 'Success',
  })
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
                'A filter that returns only processing jobs created after the specified time.',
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
                'A filter that returns only processing jobs created after the specified time.',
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
                'A filter that returns only processing jobs modified after the specified time.',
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
                'A filter that returns only processing jobs modified before the specified time.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'A string in the processing job name. This filter returns only processing jobs whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          ProcessingJobStatusSchema,
          z
            .any()
            .meta({
              description: 'A filter that retrieves only processing jobs with a specific status.',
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
    }),
  )
  .output(ListProcessingJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
