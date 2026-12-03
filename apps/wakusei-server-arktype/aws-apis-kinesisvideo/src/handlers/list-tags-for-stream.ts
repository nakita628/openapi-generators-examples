import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForStreamOutputSchema } from '../components'

export const postListTagsForStream = os
  .route({
    method: 'POST',
    path: '/listTagsForStream',
    description:
      '<p>Returns a list of tags associated with the specified stream.</p> <p>In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string')
        .and(/[a-zA-Z0-9+\/=]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
        ),
      'StreamARN?': type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The Amazon Resource Name (ARN) of the stream that you want to list tags for.'),
      'StreamName?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the stream that you want to list tags for.'),
    }),
  )
  .output(ListTagsForStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
