import { os } from '@orpc/server'
import * as v from 'valibot'
import { ImportPlaybackKeyPairResponseSchema, TagValueSchema } from '../components'

export const postImportPlaybackKeyPair = os
  .route({
    method: 'POST',
    path: '/ImportPlaybackKeyPair',
    description:
      'Imports the public portion of a new key pair and returns its <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Playback-key-pair name. The value does not need to be unique.'),
        ),
      ),
      publicKeyMaterial: v.pipe(
        v.string(),
        v.description('The public portion of a customer-generated key pair.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ),
    }),
  )
  .output(ImportPlaybackKeyPairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
