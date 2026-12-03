import { os } from '@orpc/server'
import { type } from 'arktype'
import { FramePhonemeSchema } from '../components'

export const postFrameSynthesis = os
  .route({
    method: 'POST',
    path: '/frame_synthesis',
    tags: ['音声合成'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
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
      f0: type('number[]').describe('フレームごとの基本周波数'),
      volume: type('number[]').describe('フレームごとの音量'),
      phonemes: type(FramePhonemeSchema).array().describe('音素のリスト'),
      volumeScale: type('number').describe('全体の音量'),
      outputSamplingRate: type('number.integer').describe('音声データの出力サンプリングレート'),
      outputStereo: type('boolean').describe('音声データをステレオ出力するか否か'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
