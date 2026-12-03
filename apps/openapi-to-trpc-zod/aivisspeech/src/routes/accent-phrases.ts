import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const accentPhrasesRouter = t.router({
  postAccentPhrases: t.procedure
    .input(
      z.object({
        text: z.string(),
        speaker: z.int(),
        is_kana: z.boolean().default(false).exactOptional(),
        enable_katakana_english: z
          .boolean()
          .default(true)
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(AccentPhraseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
