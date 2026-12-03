import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagResourceResponseSchema, TagValueSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/TagResource',
    description: 'Adds the specified tags to the specified resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        )
        .describe('The Amazon Resource Name (ARN) of the resource.'),
      tags: type({ '[string]': TagValueSchema }).describe(
        'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
