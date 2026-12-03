import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListTagsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListTags',
    description: 'Lists all tags for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Arn: type(ArnSchema).and(
        type('unknown').describe('The ARN of the specified resource for which to list tags.'),
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
