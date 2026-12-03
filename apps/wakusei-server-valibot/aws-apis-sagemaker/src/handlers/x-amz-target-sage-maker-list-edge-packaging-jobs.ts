import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EdgePackagingJobStatusSchema,
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListEdgePackagingJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
    description: 'Returns a list of edge packaging jobs.',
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
            v.description('Select jobs where the job was created after specified time.'),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Select jobs where the job was created before specified time.'),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Select jobs where the job was updated after specified time.'),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Select jobs where the job was updated before specified time.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description('Filter for jobs containing this name in their packaging job name.'),
          ),
        ]),
      ),
      ModelNameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description('Filter for jobs where the model name contains this string.'),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          EdgePackagingJobStatusSchema,
          v.pipe(v.any(), v.description('The job status to filter for.')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListEdgePackagingJobsSortBySchema,
          v.pipe(v.any(), v.description('Use to specify what column to sort by.')),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('What direction to sort by.')),
        ]),
      ),
    }),
  )
  .output(ListEdgePackagingJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
