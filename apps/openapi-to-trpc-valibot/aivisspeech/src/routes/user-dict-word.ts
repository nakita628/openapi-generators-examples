import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WordTypesSchema } from '../components'

const t = initTRPC.create()

export const userDictWordRouter = t.router({
  postUserDictWord: t.procedure
    .input(
      v.object({
        surface: v.pipe(v.array(v.string()), v.description('単語の表層形')),
        pronunciation: v.pipe(v.array(v.string()), v.description('単語の発音（カタカナ）')),
        accent_type: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          ),
        ),
        word_type: v.pipe(
          v.optional(WordTypesSchema, 'PROPER_NOUN'),
          v.description(
            '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          ),
        ),
        priority: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)), 5),
          v.description(
            '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          ),
        ),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserDictWordWordUuid: t.procedure
    .input(
      v.object({
        word_uuid: v.pipe(v.string(), v.description('更新する単語の UUID')),
        surface: v.pipe(v.array(v.string()), v.description('単語の表層形')),
        pronunciation: v.pipe(v.array(v.string()), v.description('単語の発音（カタカナ）')),
        accent_type: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          ),
        ),
        word_type: v.pipe(
          v.optional(WordTypesSchema, 'PROPER_NOUN'),
          v.description(
            '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          ),
        ),
        priority: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)), 5),
          v.description(
            '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserDictWordWordUuid: t.procedure
    .input(v.object({ word_uuid: v.pipe(v.string(), v.description('削除する単語の UUID')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
