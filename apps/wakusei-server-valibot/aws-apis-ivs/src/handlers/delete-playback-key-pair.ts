import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletePlaybackKeyPairResponseSchema } from '../components'

export const postDeletePlaybackKeyPair = os
  .route({
    method: 'POST',
    path: '/DeletePlaybackKeyPair',
    description:
      'Deletes a specified authorization key pair. This invalidates future viewer tokens generated using the key pair’s <code>privateKey</code>. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the key pair to be deleted.'),
      ),
    }),
  )
  .output(DeletePlaybackKeyPairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
