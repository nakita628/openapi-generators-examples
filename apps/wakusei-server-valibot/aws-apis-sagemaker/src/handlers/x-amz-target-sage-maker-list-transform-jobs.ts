import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTransformJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TransformJobStatusSchema,
} from '../components'

export const postXAmzTargetSageMakerListTransformJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTransformJobs',
    description: 'Lists transform jobs.',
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
              'A filter that returns only transform jobs created after the specified time.',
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
              'A filter that returns only transform jobs created before the specified time.',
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
              'A filter that returns only transform jobs modified after the specified time.',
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
              'A filter that returns only transform jobs modified before the specified time.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the transform job name. This filter returns only transform jobs whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          TransformJobStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that retrieves only transform jobs with a specific status.'),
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
            v.description('The sort order for results. The default is <code>Descending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListTransformJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
