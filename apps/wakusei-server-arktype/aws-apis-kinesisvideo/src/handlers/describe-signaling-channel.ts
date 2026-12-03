import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeSignalingChannelOutputSchema } from '../components'

export const postDescribeSignalingChannel = os
  .route({
    method: 'POST',
    path: '/describeSignalingChannel',
    description:
      'Returns the most current information about the signaling channel. You must specify either the name or the Amazon Resource Name (ARN) of the channel that you want to describe.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ChannelName?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the signaling channel that you want to describe.'),
      'ChannelARN?': type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The ARN of the signaling channel that you want to describe.'),
    }),
  )
  .output(DescribeSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
