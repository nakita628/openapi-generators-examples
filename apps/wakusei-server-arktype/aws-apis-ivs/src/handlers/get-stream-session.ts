import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetStreamSessionResponseSchema } from '../components'

export const postGetStreamSession = os
  .route({
    method: 'POST',
    path: '/GetStreamSession',
    description: 'Gets metadata on a specified stream.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel resource'),
      'streamId?': type('string')
        .and(/^st-[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
        .describe(
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        ),
    }),
  )
  .output(GetStreamSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
