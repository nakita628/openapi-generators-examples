import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccentPhraseSchema,
  AivmInfoSchema,
  AudioQuerySchema,
  EngineManifestSchema,
  FrameAudioQuerySchema,
  FramePhonemeSchema,
  MorphableTargetInfoSchema,
  NoteSchema,
  PresetSchema,
  ScoreSchema,
  SpeakerInfoSchema,
  SpeakerSchema,
  SupportedDevicesInfoSchema,
  UserDictWordForCompatSchema,
  UserDictWordSchema,
  WordTypesSchema,
} from './components'

export const contract = {
  postAudioQuery: oc
    .route({
      method: 'POST',
      path: '/audio_query',
      tags: ['クエリ作成'],
      summary: '音声合成用のクエリを作成する',
      description:
        '音声合成用のクエリの初期値を得ます。ここで得られたクエリはそのまま音声合成に利用できます。<br>\n各値の意味は `Schemas` を参照してください。\n\nAivisSpeech Engine では英単語は常に自動的に自然なカタカナ読みに変換されて読み上げられる仕様のため、enable_katakana_english は指定不要です（常に無視されます）。',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        text: z.string(),
        speaker: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        enable_katakana_english: z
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
      }),
    )
    .output(AudioQuerySchema),
  postAudioQueryFromPreset: oc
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
      z.object({
        text: z.string(),
        preset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        enable_katakana_english: z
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
      }),
    )
    .output(AudioQuerySchema),
  postAccentPhrases: oc
    .route({
      method: 'POST',
      path: '/accent_phrases',
      tags: ['クエリ編集'],
      summary: 'テキストからアクセント句を得る',
      description:
        "テキストからアクセント句を得ます。<br>\nis_kanaが`true`のとき、テキストは次の AquesTalk 風記法で解釈されます。デフォルトは`false`です。\n* 全てのカナはカタカナで記述される\n* アクセント句は`/`または`、`で区切る。`、`で区切った場合に限り無音区間が挿入される。\n* カナの手前に`_`を入れるとそのカナは無声化される\n* アクセント位置を`'`で指定する。全てのアクセント句にはアクセント位置を1つ指定する必要がある。\n* アクセント句末に`？`(全角)を入れることにより疑問文の発音ができる。\n\nAivisSpeech Engine では英単語は常に自動的に自然なカタカナ読みに変換されて読み上げられる仕様のため、enable_katakana_english は指定不要です（常に無視されます）。",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        text: z.string(),
        speaker: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        is_kana: z.stringbool().default(false).exactOptional(),
        enable_katakana_english: z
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
      }),
    )
    .output(z.array(AccentPhraseSchema)),
  postMoraData: oc
    .route({
      method: 'POST',
      path: '/mora_data',
      tags: ['クエリ編集'],
      summary:
        'アクセント句から音高・音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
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
    .output(z.array(AccentPhraseSchema)),
  postMoraLength: oc
    .route({
      method: 'POST',
      path: '/mora_length',
      tags: ['クエリ編集'],
      summary: 'アクセント句から音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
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
    .output(z.array(AccentPhraseSchema)),
  postMoraPitch: oc
    .route({
      method: 'POST',
      path: '/mora_pitch',
      tags: ['クエリ編集'],
      summary: 'アクセント句から音高を得る (AivisSpeech Engine では常にダミーの値が返されます)',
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
    .output(z.array(AccentPhraseSchema)),
  postSynthesis: oc
    .route({
      method: 'POST',
      path: '/synthesis',
      tags: ['音声合成'],
      summary: '音声合成する',
      description: '指定されたスタイル ID に紐づく音声合成モデルを用いて音声合成を行います。',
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
    ),
  postCancellableSynthesis: oc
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
    ),
  postMultiSynthesis: oc
    .route({
      method: 'POST',
      path: '/multi_synthesis',
      tags: ['音声合成'],
      summary: '複数まとめて音声合成する',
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
      }),
    ),
  postSingFrameAudioQuery: oc
    .route({
      method: 'POST',
      path: '/sing_frame_audio_query',
      tags: ['クエリ作成'],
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
        notes: z.array(NoteSchema).meta({ description: '音符のリスト' }),
      }),
    )
    .output(FrameAudioQuerySchema),
  postSingFrameF0: oc
    .route({
      method: 'POST',
      path: '/sing_frame_f0',
      tags: ['クエリ編集'],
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
        score: ScoreSchema,
        frame_audio_query: FrameAudioQuerySchema,
      }),
    )
    .output(z.array(z.number())),
  postSingFrameVolume: oc
    .route({
      method: 'POST',
      path: '/sing_frame_volume',
      tags: ['クエリ編集'],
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
        score: ScoreSchema,
        frame_audio_query: FrameAudioQuerySchema,
      }),
    )
    .output(z.array(z.number())),
  postFrameSynthesis: oc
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
    ),
  postConnectWaves: oc
    .route({
      method: 'POST',
      path: '/connect_waves',
      tags: ['音声合成'],
      summary: 'Base64 エンコードされた複数の WAV データを一つに結合する',
      description: 'Base64 エンコードされた WAV データを一つに結合し、WAV ファイルで返します。',
      successDescription: 'Successful Response',
    })
    .input(z.array(z.string())),
  postValidateKana: oc
    .route({
      method: 'POST',
      path: '/validate_kana',
      tags: ['クエリ作成'],
      summary: 'テキストが AquesTalk 風記法に従っているか判定する',
      description:
        'テキストが AquesTalk 風記法に従っているかどうかを判定します。従っていない場合はエラーが返ります。',
      successDescription: 'Successful Response',
    })
    .input(z.object({ text: z.string().meta({ description: '判定する対象の文字列' }) }))
    .output(z.boolean()),
  postInitializeSpeaker: oc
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
    ),
  getIsInitializedSpeaker: oc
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
    .output(z.boolean()),
  getSupportedDevices: oc
    .route({
      method: 'GET',
      path: '/supported_devices',
      tags: ['音声合成モデル管理'],
      summary: 'このビルドでサポートされている、音声合成モデルの推論デバイスを取得する',
      description:
        'このビルドでサポートされている、音声合成モデルの推論デバイスを返します。<br>\n通常、下記の値が返されます。true であっても実際に推論デバイスが利用可能とは限りません。\n- Windows: `{"cpu": true, "cuda": false, "dml": true}`\n- macOS: `{"cpu": true, "cuda": false, "dml": false}`\n- Linux: `{"cpu": true, "cuda": true, "dml": false}`',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(SupportedDevicesInfoSchema),
  postMorphableTargets: oc
    .route({
      method: 'POST',
      path: '/morphable_targets',
      tags: ['音声合成'],
      summary: '指定したスタイルに対してエンジン内のキャラクターがモーフィングが可能か判定する',
      description:
        '指定されたベーススタイルに対してエンジン内の各キャラクターがモーフィング機能を利用可能か返します。<br>\nモーフィングの許可/禁止は `/speakers `の `speaker.supported_features.synthesis_morphing` に記載されています。<br>\nプロパティが存在しない場合は、モーフィングが許可されているとみなします。<br>\n返り値のスタイル ID は string 型なので注意。<br>\nAivisSpeech Engine では話者ごとに発声タイミングが異なる関係で実装不可能なため (動作こそするが聴くに耐えない) 、\n全ての話者でモーフィングが禁止されています。',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.record(z.string(), MorphableTargetInfoSchema))),
  postSynthesisMorphing: oc
    .route({
      method: 'POST',
      path: '/synthesis_morphing',
      tags: ['音声合成'],
      summary: '2種類のスタイルでモーフィングした音声を合成する',
      description:
        '指定された 2 種類のスタイルで音声を合成、指定した割合でモーフィングした音声を得ます。<br>\nモーフィングの割合は `morph_rate` で指定でき、0.0 でベースのスタイル、1.0 でターゲットのスタイルに近づきます。<br>\nAivisSpeech Engine では話者ごとに発声タイミングが異なる関係で実装不可能なため (動作こそするが聴くに耐えない) 、\n常に 400 Bad Request を返します。',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        base_speaker: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        target_speaker: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        morph_rate: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1),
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
    ),
  getSpeakers: oc
    .route({
      method: 'GET',
      path: '/speakers',
      tags: ['話者情報'],
      summary: '話者情報の一覧を取得する',
      description: '話者情報の一覧を返します。',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SpeakerSchema)),
  getSpeakerInfo: oc
    .route({
      method: 'GET',
      path: '/speaker_info',
      tags: ['話者情報'],
      summary: 'UUID で指定された話者の情報を取得する',
      description:
        'UUID で指定された話者の情報を返します。\n画像や音声は resource_format で指定した形式で返されます。',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        speaker_uuid: z.string(),
        resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(SpeakerInfoSchema),
  getSingers: oc
    .route({
      method: 'GET',
      path: '/singers',
      tags: ['話者情報'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SpeakerSchema)),
  getSingerInfo: oc
    .route({
      method: 'GET',
      path: '/singer_info',
      tags: ['話者情報'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        speaker_uuid: z.string(),
        resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(SpeakerInfoSchema),
  getAivmModels: oc
    .route({
      method: 'GET',
      path: '/aivm_models',
      tags: ['音声合成モデル管理'],
      summary: 'インストール済みのすべての音声合成モデルの情報を取得する',
      description: 'インストール済みのすべての音声合成モデルの情報を返します。',
      successDescription: 'インストール済みのすべての音声合成モデルの情報',
    })
    .output(z.record(z.string(), AivmInfoSchema)),
  postAivmModelsInstall: oc.route({
    method: 'POST',
    path: '/aivm_models/install',
    tags: ['音声合成モデル管理'],
    summary: '音声合成モデルをインストールする',
    description:
      '音声合成モデルをインストールします。<br>\nファイルからインストールする場合は `file` を指定してください。<br>\nURL からインストールする場合は `url` を指定してください。',
    successStatus: 204,
    successDescription: 'Successful Response',
  }),
  getAivmModelsAivmModelUuid: oc
    .route({
      method: 'GET',
      path: '/aivm_models/{aivm_model_uuid}',
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルの情報を取得する',
      description: '指定された音声合成モデルの情報を取得します。',
      successDescription: '指定された音声合成モデルの情報',
    })
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    )
    .output(AivmInfoSchema),
  postAivmModelsAivmModelUuidLoad: oc
    .route({
      method: 'POST',
      path: '/aivm_models/{aivm_model_uuid}/load',
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをロードする',
      description:
        '指定された音声合成モデルをロードします。すでにロード済みの場合は何も行われません。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
  postAivmModelsAivmModelUuidUnload: oc
    .route({
      method: 'POST',
      path: '/aivm_models/{aivm_model_uuid}/unload',
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをアンロードする',
      description: '指定された音声合成モデルをアンロードします。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
  postAivmModelsAivmModelUuidUpdate: oc
    .route({
      method: 'POST',
      path: '/aivm_models/{aivm_model_uuid}/update',
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルを更新する',
      description:
        'AivisHub から指定された音声合成モデルの一番新しいバージョンをダウンロードし、\nインストール済みの音声合成モデルへ上書き更新します。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
  deleteAivmModelsAivmModelUuidUninstall: oc
    .route({
      method: 'DELETE',
      path: '/aivm_models/{aivm_model_uuid}/uninstall',
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをアンインストールする',
      description: '指定された音声合成モデルをアンインストールします。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
  getPresets: oc
    .route({
      method: 'GET',
      path: '/presets',
      tags: ['プリセット'],
      summary: 'エンジンが保持しているプリセットの設定を取得する',
      description: 'エンジンが保持しているプリセットの設定を返します。',
      successDescription: 'プリセットのリスト',
    })
    .output(z.array(PresetSchema)),
  postAddPreset: oc
    .route({
      method: 'POST',
      path: '/add_preset',
      tags: ['プリセット'],
      summary: '新しいプリセットを追加する',
      description: '新しいプリセットを追加します。',
      successDescription: '追加したプリセットのプリセットID',
    })
    .input(PresetSchema)
    .output(z.int()),
  postUpdatePreset: oc
    .route({
      method: 'POST',
      path: '/update_preset',
      tags: ['プリセット'],
      summary: '既存のプリセットを更新する',
      description: '既存のプリセットを更新します。',
      successDescription: '更新したプリセットのプリセットID',
    })
    .input(PresetSchema)
    .output(z.int()),
  postDeletePreset: oc
    .route({
      method: 'POST',
      path: '/delete_preset',
      tags: ['プリセット'],
      summary: '既存のプリセットを削除する',
      description: '既存のプリセットを削除します。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '削除するプリセットのプリセットID' }),
      }),
    ),
  getUserDict: oc
    .route({
      method: 'GET',
      path: '/user_dict',
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語の一覧を取得する',
      description:
        'ユーザー辞書に登録されている単語の一覧を返します。<br>\n複合語アクセントのサポートを有効にするか次第で、返されるデータ型が変化します。<br>\nデフォルトでは、従来の API と互換性のある `UserDictWordForCompat` を返します。<br>\n`?enable_compound_accent=true` を指定すると、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` を返します。',
      successDescription: 'ユーザー辞書に登録されている単語情報のリスト',
    })
    .input(
      z.object({
        enable_compound_accent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
          })
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.union([UserDictWordSchema, UserDictWordForCompatSchema]))),
  postUserDictWord: oc
    .route({
      method: 'POST',
      path: '/user_dict_word',
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に単語を追加する',
      description:
        'ユーザー辞書に単語を追加します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      successDescription: '追加した単語の UUID',
    })
    .input(
      z.object({
        surface: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の表層形' }),
        pronunciation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の発音（カタカナ）' }),
        accent_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          }),
        word_type: WordTypesSchema.default('PROPER_NOUN')
          .meta({
            description:
              '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          })
          .exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .default(5)
          .meta({
            description:
              '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          })
          .exactOptional(),
      }),
    )
    .output(z.string()),
  putUserDictWordWordUuid: oc
    .route({
      method: 'PUT',
      path: '/user_dict_word/{word_uuid}',
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を更新する',
      description:
        'ユーザー辞書に登録されている単語を更新します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        word_uuid: z.string().meta({ description: '更新する単語の UUID' }),
        surface: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の表層形' }),
        pronunciation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の発音（カタカナ）' }),
        accent_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          }),
        word_type: WordTypesSchema.default('PROPER_NOUN')
          .meta({
            description:
              '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          })
          .exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .default(5)
          .meta({
            description:
              '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          })
          .exactOptional(),
      }),
    ),
  deleteUserDictWordWordUuid: oc
    .route({
      method: 'DELETE',
      path: '/user_dict_word/{word_uuid}',
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を削除する',
      description: 'ユーザー辞書に登録されている単語を削除します。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ word_uuid: z.string().meta({ description: '削除する単語の UUID' }) })),
  postImportUserDict: oc
    .route({
      method: 'POST',
      path: '/import_user_dict',
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書をインポートする',
      description:
        '指定されたユーザー辞書をインポートします。<br>\n従来の API と互換性のある `UserDictWordForCompat` と、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` の両方の型に対応しています。<br>\n`?override=true` を指定すると、UUID が重複したエントリはインポートしたデータで上書きされます。',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        override: z
          .stringbool()
          .meta({ description: '重複したエントリがあった場合、上書きするかどうか' }),
      }),
    ),
  getSetting: oc.route({
    method: 'GET',
    path: '/setting',
    tags: ['設定'],
    summary: 'Setting Get',
    description: '設定ページを返します。',
    successDescription: 'Successful Response',
  }),
  postSetting: oc.route({
    method: 'POST',
    path: '/setting',
    tags: ['設定'],
    summary: 'Setting Post',
    description: '設定を更新します。',
    successStatus: 204,
    successDescription: 'Successful Response',
  }),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['その他'],
      summary: 'Version',
      description: 'エンジンのバージョンを取得します。',
      successDescription: 'Successful Response',
    })
    .output(z.string()),
  getCoreVersions: oc
    .route({
      method: 'GET',
      path: '/core_versions',
      tags: ['その他'],
      summary: 'Core Versions',
      description: '利用可能なコアのバージョン一覧を取得します。',
      successDescription: 'Successful Response',
    })
    .output(z.array(z.string())),
  getEngineManifest: oc
    .route({
      method: 'GET',
      path: '/engine_manifest',
      tags: ['その他'],
      summary: 'Engine Manifest',
      description: 'エンジンマニフェストを取得します。',
      successDescription: 'Successful Response',
    })
    .output(EngineManifestSchema),
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['その他'],
    summary: 'Get Portal Page',
    description: 'ポータルページを返します。',
    successDescription: 'Successful Response',
  }),
}
