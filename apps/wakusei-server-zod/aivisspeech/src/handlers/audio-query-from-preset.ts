import { os } from '@orpc/server'
import * as z from 'zod'
import { AudioQuerySchema } from '../components'

export const postAudioQueryFromPreset = os
  .route({
    method: 'POST',
    path: '/audio_query_from_preset',
    tags: ['クエリ作成'],
    summary: '音声合成用のクエリをプリセットを用いて作成する',
    description:
      '音声合成用のクエリの初期値を得ます。ここで得られたクエリはそのまま音声合成に利用できます。<br>\n各値の意味は `Schemas` を参照してください。\n\nAivisSpeech Engine では英単語は常に自動的に自然なカタカナ読みに変換されて読み上げられる仕様のため、enable_katakana_english は指定不要です（常に無視されます）。',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      text: z.string(),
      preset_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      enable_katakana_english: z
        .stringbool()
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
  .output(AudioQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
