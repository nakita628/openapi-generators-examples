import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AutoMLJobStatusSchema,
  AutoMLNameContainsSchema,
  AutoMLSortBySchema,
  AutoMLSortOrderSchema,
  ListAutoMLJobsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListAutoMLJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAutoMLJobs',
    description: 'Request a list of jobs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Request a list of jobs, using a filter for time.')),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          AutoMLNameContainsSchema,
          v.pipe(v.any(), v.description('Request a list of jobs, using a search filter for name.')),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          AutoMLJobStatusSchema,
          v.pipe(v.any(), v.description('Request a list of jobs, using a filter for status.')),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          AutoMLSortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sort order for the results. The default is <code>Descending</code>.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          AutoMLSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameter by which to sort the results. The default is <code>Name</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAutoMLJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
