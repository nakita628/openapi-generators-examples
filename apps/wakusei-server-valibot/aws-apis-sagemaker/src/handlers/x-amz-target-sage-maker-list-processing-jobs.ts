import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only processing jobs created after the specified time.',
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
              'A filter that returns only processing jobs created after the specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only processing jobs modified after the specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only processing jobs modified before the specified time.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the processing job name. This filter returns only processing jobs whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          ProcessingJobStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that retrieves only processing jobs with a specific status.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field to sort results by. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListProcessingJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
