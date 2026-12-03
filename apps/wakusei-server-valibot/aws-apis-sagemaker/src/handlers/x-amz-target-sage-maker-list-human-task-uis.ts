import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListHumanTaskUisResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListHumanTaskUis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
    description: 'Returns information about the human task user interfaces in your account.',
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
              'A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.',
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
              'A filter that returns only human task user interfaces that were created before the specified timestamp.',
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
  .output(ListHumanTaskUisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
