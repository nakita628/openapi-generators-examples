import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetStreamSessionResponseSchema } from '../components'

export const postGetStreamSession = os
  .route({
    method: 'POST',
    path: '/GetStreamSession',
    description: 'Gets metadata on a specified stream.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      channelArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the channel resource'),
      ),
      streamId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^st-[a-zA-Z0-9]+$/), v.codePoints(26)),
          v.description(
            'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
          ),
        ),
      ),
    }),
  )
  .output(GetStreamSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
