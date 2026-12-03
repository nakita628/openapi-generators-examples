import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Playback-key-pair name. The value does not need to be unique.'),
      publicKeyMaterial: type('string').describe(
        'The public portion of a customer-generated key pair.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
    }),
  )
  .output(ImportPlaybackKeyPairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
