import { os } from '@orpc/server'
import * as z from 'zod'
import { AccentPhraseSchema } from '../components'

export const postCancellableSynthesis = os
  .route({
    method: 'POST',
    path: '/cancellable_synthesis',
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
      enable_interrogative_upspeak: z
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
      accent_phrases: z.array(AccentPhraseSchema).meta({ description: 'アクセント句のリスト。' }),
      speedScale: z
        .number()
        .meta({
          description:
            '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
        }),
      intonationScale: z
        .number()
        .meta({
          description:
            '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
        }),
      tempoDynamicsScale: z
        .number()
        .default(1)
        .meta({
          description:
            '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
        })
        .exactOptional(),
      pitchScale: z
        .number()
        .meta({
          description:
            '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
        }),
      volumeScale: z
        .number()
        .meta({
          description:
            '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
        }),
      prePhonemeLength: z.number().meta({ description: '音声の前の無音時間 (秒)。' }),
      postPhonemeLength: z.number().meta({ description: '音声の後の無音時間 (秒)。' }),
      pauseLength: z
        .union([z.number(), z.null()])
        .meta({
          description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
        })
        .exactOptional(),
      pauseLengthScale: z
        .number()
        .default(1)
        .meta({ description: '句読点などの無音時間（倍率）。デフォルト値は 1 。' })
        .exactOptional(),
      outputSamplingRate: z.int().meta({ description: '音声データの出力サンプリングレート。' }),
      outputStereo: z.boolean().meta({ description: '音声データをステレオ出力するか否か。' }),
      kana: z
        .string()
        .meta({
          description:
            '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
