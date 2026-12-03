import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WordTypesSchema } from '../components'

const t = initTRPC.create()

export const userDictWordRouter = t.router({
  postUserDictWord: t.procedure
    .input(
      z.object({
        surface: z.array(z.string()).meta({ description: '単語の表層形' }),
        pronunciation: z.array(z.string()).meta({ description: '単語の発音（カタカナ）' }),
        accent_type: z
          .array(z.int())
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
          .int()
          .min(0)
          .max(10)
          .default(5)
          .meta({
            description:
              '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          })
          .exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserDictWordWordUuid: t.procedure
    .input(
      z.object({
        word_uuid: z.string().meta({ description: '更新する単語の UUID' }),
        surface: z.array(z.string()).meta({ description: '単語の表層形' }),
        pronunciation: z.array(z.string()).meta({ description: '単語の発音（カタカナ）' }),
        accent_type: z
          .array(z.int())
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
          .int()
          .min(0)
          .max(10)
          .default(5)
          .meta({
            description:
              '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserDictWordWordUuid: t.procedure
    .input(z.object({ word_uuid: z.string().meta({ description: '削除する単語の UUID' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
