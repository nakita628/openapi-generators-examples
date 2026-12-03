import { os } from '@orpc/server'
import * as z from 'zod'

export const getIsInitializedSpeaker = os
  .route({
    method: 'GET',
    path: '/is_initialized_speaker',
    tags: ['音声合成モデル管理'],
    summary: '指定されたスタイル ID に紐づく音声合成モデルがロードされているかを確認する',
    description:
      '指定されたスタイル ID に紐づく音声合成モデルがロードされているかどうかを返します。',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  )
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
