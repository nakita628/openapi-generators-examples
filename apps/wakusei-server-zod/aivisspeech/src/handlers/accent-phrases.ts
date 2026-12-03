import { os } from '@orpc/server'
import * as z from 'zod'
import { AccentPhraseSchema } from '../components'

export const postAccentPhrases = os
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
  .output(z.array(AccentPhraseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
