import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListEntityRecognizerSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizerSummaries',
    description: 'Gets a list of summaries for the entity recognizers that you have created.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListEntityRecognizerSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
