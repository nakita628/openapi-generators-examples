import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImportPlaybackKeyPairResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ImportPlaybackKeyPairRouter = t.router({
  postImportPlaybackKeyPair: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(0)
          .max(128)
          .meta({ description: 'Playback-key-pair name. The value does not need to be unique.' })
          .exactOptional(),
        publicKeyMaterial: z
          .string()
          .meta({ description: 'The public portion of a customer-generated key pair.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          })
          .exactOptional(),
      }),
    )
    .output(ImportPlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
