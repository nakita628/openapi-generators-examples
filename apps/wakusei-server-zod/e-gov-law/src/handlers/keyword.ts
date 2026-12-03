import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CategoryCdSchema,
  KeywordResponseSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  ResponseFormatSchema,
} from '../components'

export const getKeyword = os
  .route({
    method: 'GET',
    path: '/keyword',
    tags: ['laws-api'],
    summary: 'キーワード検索API',
    description:
      '## 概要\n> キーワード（`keyword`）を指定必須とし、法令本文内に指定したキーワード（`keyword`）を含む法令を取得します。<br>\n> 本エンドポイントでは、法令本文（`law_full_text`）を対象に全文検索を行います。<br>\n> 指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * ### `sentences`\n>> &nbsp;&nbsp;キーワード（`keyword`）に該当する法令本文の見出し等の構造（`position`）と条文内容（`text`）が格納されます。\n',
    successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
  })
  .input(
    z.object({
      keyword: z.string(),
      law_num: z.string().exactOptional(),
      law_num_era: LawNumEraSchema.exactOptional(),
      law_num_num: z.string().exactOptional(),
      law_num_type: LawNumTypeSchema.exactOptional(),
      law_num_year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      law_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LawTypeSchema),
          ),
        )
        .exactOptional(),
      asof: z.iso.date().exactOptional(),
      category_cd: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CategoryCdSchema),
          ),
        )
        .exactOptional(),
      promulgation_date_from: z.iso.date().exactOptional(),
      promulgation_date_to: z.iso.date().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      order: z.string().exactOptional(),
      response_format: z
        .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
        .exactOptional(),
      sentences_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sentence_text_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      highlight_tag: z.string().exactOptional(),
    }),
  )
  .output(KeywordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
