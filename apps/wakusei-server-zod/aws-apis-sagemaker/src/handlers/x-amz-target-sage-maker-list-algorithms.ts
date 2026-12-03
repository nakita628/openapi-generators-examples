import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only algorithms created after the specified time (timestamp).',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only algorithms created before the specified time (timestamp).',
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
                'A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          AlgorithmSortBySchema,
          z
            .any()
            .meta({
              description:
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for the results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAlgorithmsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
