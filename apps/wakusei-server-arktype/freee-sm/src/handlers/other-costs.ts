import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OtherCostDetailSchema,
  OtherCostMinimalResponseSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../components'

export const getOtherCosts = os
  .route({
    method: 'GET',
    path: '/other_costs',
    tags: ['other_costs'],
    summary: 'その他原価一覧',
    description:
      '<h2 id="">概要</h2>\n<p>その他原価の一覧を取得します。\n登録されているその他原価情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致するその他原価のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_amount_excluding_tax : 金額(税抜)の絞り込み下限</p>\n</li>\n<li>\n<p>end_amount_excluding_tax : 金額(税抜)の絞り込み上限</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>other_cost_no : その他原価No.</p>\n</li>\n<li>\n<p>start_last_updated_date : 更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_incurred_date : 発生日の絞り込み開始日</p>\n</li>\n<li>\n<p>end_incurred_date : 発生日の絞り込み終了日</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
    successDescription: 'その他原価一覧のレスポンス',
  })
  .input(
    type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
      'start_amount_excluding_tax?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
        .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
      'end_amount_excluding_tax?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
        .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
      'business_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        ).array(),
      ),
      'other_cost_no?': type('string'),
      'canceled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start_last_updated_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_last_updated_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_incurred_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_incurred_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ),
    }),
  )
  .output(
    type({
      other_costs: type(OtherCostDetailSchema).array(),
      meta: PaginationMetaSchema,
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOtherCosts = os
  .route({
    method: 'POST',
    path: '/other_costs',
    tags: ['other_costs'],
    summary: 'その他原価登録',
    description:
      '<h2 id="">概要</h2>\n<p>新しいその他原価を登録します。\n案件に紐づくその他原価、または案件に紐づかないその他原価を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>',
    successStatus: 201,
    successDescription: 'その他原価登録のレスポンス',
  })
  .input(
    type(WithCompanyIdSchema).and(
      type({
        'business_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('案件ID'),
        amount_excluding_tax: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
          .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
          .describe('税抜金額'),
        incurred_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('発生日'),
        'memo?': type('string | null').describe('メモ'),
        '+': 'reject',
      }),
    ),
  )
  .output(OtherCostMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOtherCostsId = os
  .route({
    method: 'GET',
    path: '/other_costs/{id}',
    tags: ['other_costs'],
    summary: 'その他原価詳細取得',
    description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価の詳細情報を取得します。\n</p>',
    successDescription: 'その他原価詳細取得のレスポンス',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    }),
  )
  .output(OtherCostDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOtherCostsId = os
  .route({
    method: 'PATCH',
    path: '/other_costs/{id}',
    tags: ['other_costs'],
    summary: 'その他原価更新',
    description:
      '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を更新します。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<p>freee会計の取引明細インポートから登録されたその他原価は本APIでは更新できません。該当データを更新しようとした場合はエラーになります。</p>',
    successDescription: 'その他原価更新のレスポンス',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
    }),
  )
  .output(OtherCostMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOtherCostsIdRestoration = os
  .route({
    method: 'POST',
    path: '/other_costs/{id}/restoration',
    tags: ['other_costs'],
    summary: 'その他原価復元',
    description: '<h2 id="">概要</h2>\n<p>指定されたIDの取消済みその他原価を復元します。\n</p>',
    successDescription: 'その他原価復元のレスポンス',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('事業所ID'),
    }),
  )
  .output(OtherCostMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOtherCostsIdCancellation = os
  .route({
    method: 'POST',
    path: '/other_costs/{id}/cancellation',
    tags: ['other_costs'],
    summary: 'その他原価取消',
    description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を取り消します。\n</p>',
    successDescription: 'その他原価取消のレスポンス',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('事業所ID'),
    }),
  )
  .output(OtherCostMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
