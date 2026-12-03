import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceOutputSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/ListTagsForResource',
    description: 'Returns a list of tags associated with the specified signaling channel.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]*/), v.minCodePoints(0), v.maxCodePoints(512)),
          v.description(
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
          ),
        ),
      ),
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
