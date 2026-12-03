import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListChannelsResponseSchema } from '../components'

export const postListChannels = os
  .route({
    method: 'POST',
    path: '/ListChannels',
    description:
      'Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException).',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filterByName?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Filters the channel list to match the specified name.'),
      'filterByRecordingConfigurationArn?': type('string')
        .and(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Filters the channel list to match the specified recording-configuration ARN.'),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
