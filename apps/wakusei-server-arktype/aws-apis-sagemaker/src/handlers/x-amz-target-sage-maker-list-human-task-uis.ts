import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListHumanTaskUisResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListHumanTaskUis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
    description: 'Returns information about the human task user interfaces in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only human task user interfaces that were created before the specified timestamp.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
        ),
      ),
    }),
  )
  .output(ListHumanTaskUisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
