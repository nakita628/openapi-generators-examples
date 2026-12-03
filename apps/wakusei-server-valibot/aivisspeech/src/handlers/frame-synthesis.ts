import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      core_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      ),
      f0: v.pipe(v.array(v.number()), v.description('フレームごとの基本周波数')),
      volume: v.pipe(v.array(v.number()), v.description('フレームごとの音量')),
      phonemes: v.pipe(v.array(FramePhonemeSchema), v.description('音素のリスト')),
      volumeScale: v.pipe(v.number(), v.description('全体の音量')),
      outputSamplingRate: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('音声データの出力サンプリングレート'),
      ),
      outputStereo: v.pipe(v.boolean(), v.description('音声データをステレオ出力するか否か')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
