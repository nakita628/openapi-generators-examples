import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDeleteStreamKey = os
  .route({
    method: 'POST',
    path: '/DeleteStreamKey',
    description:
      'Deletes the stream key for the specified ARN, so it can no longer be used to stream.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the stream key to be deleted.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
