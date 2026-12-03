import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'ARN of the key pair to be deleted.' }),
    }),
  )
  .output(DeletePlaybackKeyPairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
