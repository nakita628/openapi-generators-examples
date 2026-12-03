import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ChannelARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('The Amazon Resource Name (ARN) of the channel.'),
      ),
      MediaStorageConfiguration: v.pipe(
        v.partial(
          v.object({
            StreamARN: v.intersect([
              ResourceARNSchema,
              v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream ')),
            ]),
            Status: v.intersect([
              MediaStorageConfigurationStatusSchema,
              v.pipe(v.any(), v.description('The status of the media storage configuration.')),
            ]),
          }),
        ),
        v.description(
          'A structure that encapsulates, or contains, the media storage configuration properties.',
        ),
      ),
    }),
  )
  .output(UpdateMediaStorageConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
