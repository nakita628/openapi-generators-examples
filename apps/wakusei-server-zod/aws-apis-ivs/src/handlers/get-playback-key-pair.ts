import { os } from '@orpc/server'
import * as z from 'zod'
import { GetPlaybackKeyPairResponseSchema } from '../components'

export const postGetPlaybackKeyPair = os
  .route({
    method: 'POST',
    path: '/GetPlaybackKeyPair',
    description:
      'Gets a specified playback authorization key pair and returns the <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> held by the caller can be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'ARN of the key pair to be returned.' }),
    }),
  )
  .output(GetPlaybackKeyPairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
