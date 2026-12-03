import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeMediaStorageConfigurationOutputSchema } from '../components'

export const postDescribeMediaStorageConfiguration = os
  .route({
    method: 'POST',
    path: '/describeMediaStorageConfiguration',
    description:
      'Returns the most current information about the channel. Specify the <code>ChannelName</code> or <code>ChannelARN</code> in the input.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ChannelName?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the channel.'),
      'ChannelARN?': type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The Amazon Resource Name (ARN) of the channel.'),
    }),
  )
  .output(DescribeMediaStorageConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
