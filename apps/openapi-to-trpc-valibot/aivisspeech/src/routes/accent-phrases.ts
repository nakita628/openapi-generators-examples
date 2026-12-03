import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const accentPhrasesRouter = t.router({
  postAccentPhrases: t.procedure
    .input(
      v.object({
        text: v.string(),
        speaker: v.pipe(v.number(), v.integer()),
        is_kana: v.optional(v.boolean(), false),
        enable_katakana_english: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
        core_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        ),
      }),
    )
    .output(v.array(AccentPhraseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
