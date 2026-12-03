import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListEntityRecognizerSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizerSummaries',
    description: 'Gets a list of summaries for the entity recognizers that you have created.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListEntityRecognizerSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
