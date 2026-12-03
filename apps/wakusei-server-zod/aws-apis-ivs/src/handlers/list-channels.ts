import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filterByName: z
        .string()
        .regex(/^[a-zA-Z0-9-_]*$/)
        .min(0)
        .max(128)
        .meta({ description: 'Filters the channel list to match the specified name.' })
        .exactOptional(),
      filterByRecordingConfigurationArn: z
        .string()
        .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .min(0)
        .max(128)
        .meta({
          description:
            'Filters the channel list to match the specified recording-configuration ARN.',
        })
        .exactOptional(),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
