import { os } from '@orpc/server'
import * as z from 'zod'

export const postInitializeSpeaker = os
  .route({
    method: 'POST',
    path: '/initialize_speaker',
    tags: ['音声合成モデル管理'],
    summary: '指定されたスタイル ID に紐づく音声合成モデルをロードする',
    description:
      '指定されたスタイル ID に紐づく音声合成モデルをロードします。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      skip_reinit: z
        .stringbool()
        .default(false)
        .meta({ description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
