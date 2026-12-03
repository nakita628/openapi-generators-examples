import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ModelCardName: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('List export jobs for the model card with the specified name.'),
        ),
      ]),
      ModelCardVersion: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('List export jobs for the model card with the specified version.'),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Only list model card export jobs that were created after the time specified.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Only list model card export jobs that were created before the time specified.',
            ),
          ),
        ]),
      ),
      ModelCardExportJobNameContains: v.optional(
        v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Only list model card export jobs with names that contain the specified string.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          ModelCardExportJobStatusSchema,
          v.pipe(
            v.any(),
            v.description('Only list model card export jobs with the specified status.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ModelCardExportJobSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'Sort model card export jobs by either name or creation time. Sorts by creation time by default.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          ModelCardExportJobSortOrderSchema,
          v.pipe(
            v.any(),
            v.description('Sort model card export jobs by ascending or descending order.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListModelCardExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
