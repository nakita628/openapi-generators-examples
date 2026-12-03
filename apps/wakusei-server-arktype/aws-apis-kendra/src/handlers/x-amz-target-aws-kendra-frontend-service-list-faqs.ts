import { os } from '@orpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListFaqsResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListFaqs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListFaqs',
    description: 'Gets a list of FAQ lists associated with an index.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      IndexId: type(IndexIdSchema).and(
        type('unknown').describe('The index that contains the FAQ lists.'),
      ),
    }),
  )
  .output(ListFaqsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
