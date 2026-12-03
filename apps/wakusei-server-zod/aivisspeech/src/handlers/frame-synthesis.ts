import { os } from '@orpc/server'
import * as z from 'zod'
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
      f0: z.array(z.number()).meta({ description: 'フレームごとの基本周波数' }),
      volume: z.array(z.number()).meta({ description: 'フレームごとの音量' }),
      phonemes: z.array(FramePhonemeSchema).meta({ description: '音素のリスト' }),
      volumeScale: z.number().meta({ description: '全体の音量' }),
      outputSamplingRate: z.int().meta({ description: '音声データの出力サンプリングレート' }),
      outputStereo: z.boolean().meta({ description: '音声データをステレオ出力するか否か' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
