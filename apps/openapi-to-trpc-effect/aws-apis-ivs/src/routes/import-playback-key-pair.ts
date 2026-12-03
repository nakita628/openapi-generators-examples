import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportPlaybackKeyPairResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ImportPlaybackKeyPairRouter = t.router({
  postImportPlaybackKeyPair: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'Playback-key-pair name. The value does not need to be unique.',
            }),
          ),
          publicKeyMaterial: Schema.String.annotate({
            description: 'The public portion of a customer-generated key pair.',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportPlaybackKeyPairResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
