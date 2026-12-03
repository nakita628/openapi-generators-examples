import { os } from '@orpc/server'
import { type } from 'arktype'
import { StopStreamResponseSchema } from '../components'

export const postStopStream = os
  .route({
    method: 'POST',
    path: '/StopStream',
    description:
      '<p>Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction with <a>DeleteStreamKey</a> to prevent further streaming to a channel.</p> <note> <p>Many streaming client-software libraries automatically reconnect a dropped RTMPS session, so to stop the stream permanently, you may want to first revoke the <code>streamKey</code> attached to the channel.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel for which the stream is to be stopped.'),
    }),
  )
  .output(StopStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
