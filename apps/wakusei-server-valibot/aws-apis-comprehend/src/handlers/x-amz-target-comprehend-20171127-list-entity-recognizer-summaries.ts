import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListEntityRecognizerSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizerSummaries',
    description: 'Gets a list of summaries for the entity recognizers that you have created.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListEntityRecognizerSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
