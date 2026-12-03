import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

export const getLaws = os
  .route({
    method: 'GET',
    path: '/laws',
    tags: ['laws-api'],
    summary: '法令一覧取得API',
    description:
      '## 概要\n> &nbsp;&nbsp;指定条件に該当する法令データが返却されます。<br>\n> &nbsp;&nbsp;例えば、法令名（`law_title`）を指定した場合、指定した法令名を含む法令データが返却されます。<br>\n> &nbsp;&nbsp;法令種別（`law_type`）を指定した場合、指定した法令種別の法令データが返却されます。<br>\n> &nbsp;&nbsp;指定必須のパラメータはありません。また、全パラメータを組み合わせる必要もありません。<br>\n> &nbsp;&nbsp;必要なパラメータを組み合わせて法令データを取得することができます。<br>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントは、指定条件に該当するデータを`laws`に格納します。<br>\n> &nbsp;&nbsp;`laws`配下に格納されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * `current_revision_info`\n>>  &nbsp;&nbsp;&nbsp;法令の時点（`asof`）等の指定にかかわらず、現時点で最新の改正履歴を格納します。<br>\n',
    successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
  })
  .input(
    type({
      'law_id?': type('string'),
      'law_num?': type('string'),
      'law_num_era?': LawNumEraSchema,
      'law_num_num?': type('string'),
      'law_num_type?': LawNumTypeSchema,
      'law_num_year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'law_title?': type('string'),
      'law_title_kana?': type('string'),
      'law_type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LawTypeSchema).array(),
        ),
      ),
      'amendment_law_id?': type('string'),
      'asof?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'category_cd?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CategoryCdSchema).array(),
        ),
      ),
      'mission?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MissionSchema).array(),
        ),
      ),
      'omit_current_revision_info?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'promulgation_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'promulgation_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'repeal_status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RepealStatusSchema).array(),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'order?': type('string'),
      'response_format?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(ResponseFormatSchema).or('null'),
      ),
    }),
  )
  .output(LawsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
