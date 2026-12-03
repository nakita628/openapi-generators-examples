import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      text: type('string'),
      preset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_katakana_english?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  )
  .output(AudioQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
