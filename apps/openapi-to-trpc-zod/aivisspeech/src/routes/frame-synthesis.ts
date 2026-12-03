import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FramePhonemeSchema } from '../components'

const t = initTRPC.create()

export const frameSynthesisRouter = t.router({
  postFrameSynthesis: t.procedure
    .input(
      z.object({
        speaker: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
