import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListModelsOutputSchema,
  ModelNameContainsSchema,
  ModelSortKeySchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModels',
    description: 'Lists models created with the <code>CreateModel</code> API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          ModelSortKeySchema,
          v.pipe(
            v.any(),
            v.description('Sorts the list of results. The default is <code>CreationTime</code>.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          OrderKeySchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Descending</code>.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          ModelNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the model name. This filter returns only models whose name contains the specified string.',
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
              'A filter that returns only models created before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListModelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
