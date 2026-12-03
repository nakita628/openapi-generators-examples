import { os } from '@orpc/server'
import * as v from 'valibot'
import { WordTypesSchema } from '../components'

export const postUserDictWord = os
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
    v.object({
      surface: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('単語の表層形'),
      ),
      pronunciation: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('単語の発音（カタカナ）'),
      ),
      accent_type: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
        ),
      ),
      word_type: v.optional(
        v.pipe(
          v.optional(WordTypesSchema, 'PROPER_NOUN'),
          v.description(
            '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10),
            ),
            '5',
          ),
          v.description(
            '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserDictWordWordUuid = os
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
    v.object({
      word_uuid: v.pipe(v.string(), v.description('更新する単語の UUID')),
      surface: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('単語の表層形'),
      ),
      pronunciation: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('単語の発音（カタカナ）'),
      ),
      accent_type: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
        ),
      ),
      word_type: v.optional(
        v.pipe(
          v.optional(WordTypesSchema, 'PROPER_NOUN'),
          v.description(
            '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10),
            ),
            '5',
          ),
          v.description(
            '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserDictWordWordUuid = os
  .route({
    method: 'DELETE',
    path: '/user_dict_word/{word_uuid}',
    tags: ['ユーザー辞書'],
    summary: 'ユーザー辞書に登録されている単語を削除する',
    description: 'ユーザー辞書に登録されている単語を削除します。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(v.object({ word_uuid: v.pipe(v.string(), v.description('削除する単語の UUID')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
