import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MediaStorageConfigurationStatusSchema,
  ResourceARNSchema,
  UpdateMediaStorageConfigurationOutputSchema,
} from '../components'

export const postUpdateMediaStorageConfiguration = os
  .route({
    method: 'POST',
    path: '/updateMediaStorageConfiguration',
    description:
      '<p>Associates a <code>SignalingChannel</code> to a stream to store the media. There are two signaling modes that can specified :</p> <ul> <li> <p>If the <code>StorageStatus</code> is disabled, no data will be stored, and the <code>StreamARN</code> parameter will not be needed. </p> </li> <li> <p>If the <code>StorageStatus</code> is enabled, the data will be stored in the <code>StreamARN</code> provided. </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      ChannelARN: type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The Amazon Resource Name (ARN) of the channel.'),
      MediaStorageConfiguration: type({
        'StreamARN?': type(ResourceARNSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the stream '),
        ),
        'Status?': type(MediaStorageConfigurationStatusSchema).and(
          type('unknown').describe('The status of the media storage configuration.'),
        ),
      }).describe(
        'A structure that encapsulates, or contains, the media storage configuration properties.',
      ),
    }),
  )
  .output(UpdateMediaStorageConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
