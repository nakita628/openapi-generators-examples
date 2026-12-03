import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AlgorithmSortBySchema,
  CreationTimeSchema,
  ListAlgorithmsOutputSchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListAlgorithms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAlgorithms',
    description: 'Lists the machine learning algorithms that have been created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only algorithms created after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only algorithms created before the specified time (timestamp).',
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
              'A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          AlgorithmSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for the results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListAlgorithmsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
