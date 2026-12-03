import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filterByName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Filters the channel list to match the specified name.'),
        ),
      ),
      filterByRecordingConfigurationArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(0),
            v.maxCodePoints(128),
          ),
          v.description(
            'Filters the channel list to match the specified recording-configuration ARN.',
          ),
        ),
      ),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
