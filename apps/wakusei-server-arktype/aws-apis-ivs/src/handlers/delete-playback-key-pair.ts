import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the key pair to be deleted.'),
    }),
  )
  .output(DeletePlaybackKeyPairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
