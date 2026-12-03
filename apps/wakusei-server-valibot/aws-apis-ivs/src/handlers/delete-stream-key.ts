import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the stream key to be deleted.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
