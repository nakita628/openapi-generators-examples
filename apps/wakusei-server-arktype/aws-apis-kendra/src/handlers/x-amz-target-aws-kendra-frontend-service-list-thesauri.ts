import { os } from '@orpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListThesauriResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListThesauri = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListThesauri',
    description: 'Lists the thesauri for an index.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      IndexId: type(IndexIdSchema).and(
        type('unknown').describe('The identifier of the index with one or more thesauri.'),
      ),
    }),
  )
  .output(ListThesauriResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
