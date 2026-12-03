import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  )
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
