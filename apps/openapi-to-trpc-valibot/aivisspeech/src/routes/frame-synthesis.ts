import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FramePhonemeSchema } from '../components'

const t = initTRPC.create()

export const frameSynthesisRouter = t.router({
  postFrameSynthesis: t.procedure
    .input(
      v.object({
        speaker: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
