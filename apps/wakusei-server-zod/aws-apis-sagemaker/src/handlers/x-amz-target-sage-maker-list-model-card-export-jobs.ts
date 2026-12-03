import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EntityNameSchema,
  IntegerSchema,
  ListModelCardExportJobsResponseSchema,
  ModelCardExportJobSortBySchema,
  ModelCardExportJobSortOrderSchema,
  ModelCardExportJobStatusSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelCardExportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
    description: 'List the export jobs for the Amazon SageMaker Model Card.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ModelCardName: z.intersection(
        EntityNameSchema,
        z
          .any()
          .meta({ description: 'List export jobs for the model card with the specified name.' }),
      ),
      ModelCardVersion: z
        .intersection(
          IntegerSchema,
          z
            .any()
            .meta({
              description: 'List export jobs for the model card with the specified version.',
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
                'Only list model card export jobs that were created after the time specified.',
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
                'Only list model card export jobs that were created before the time specified.',
            }),
        )
        .exactOptional(),
      ModelCardExportJobNameContains: z
        .intersection(
          EntityNameSchema,
          z
            .any()
            .meta({
              description:
                'Only list model card export jobs with names that contain the specified string.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          ModelCardExportJobStatusSchema,
          z
            .any()
            .meta({ description: 'Only list model card export jobs with the specified status.' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ModelCardExportJobSortBySchema,
          z
            .any()
            .meta({
              description:
                'Sort model card export jobs by either name or creation time. Sorts by creation time by default.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          ModelCardExportJobSortOrderSchema,
          z
            .any()
            .meta({ description: 'Sort model card export jobs by ascending or descending order.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListModelCardExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
