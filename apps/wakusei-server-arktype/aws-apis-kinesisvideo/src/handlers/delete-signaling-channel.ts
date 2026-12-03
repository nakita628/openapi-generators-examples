import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteSignalingChannelOutputSchema } from '../components'

export const postDeleteSignalingChannel = os
  .route({
    method: 'POST',
    path: '/deleteSignalingChannel',
    description:
      "Deletes a specified signaling channel. <code>DeleteSignalingChannel</code> is an asynchronous operation. If you don't specify the channel's current version, the most recent version is deleted.",
    successDescription: 'Success',
  })
  .input(
    type({
      ChannelARN: type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
        ),
      'CurrentVersion?': type('string')
        .and(/[a-zA-Z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
        ),
    }),
  )
  .output(DeleteSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
