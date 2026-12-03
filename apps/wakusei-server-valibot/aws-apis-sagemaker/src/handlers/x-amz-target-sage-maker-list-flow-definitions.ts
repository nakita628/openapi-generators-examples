import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListFlowDefinitionsResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListFlowDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
    description: 'Returns information about the flow definitions in your account.',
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
              'A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.',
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
              'A filter that returns only flow definitions that were created before the specified timestamp.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListFlowDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
