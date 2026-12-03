import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      company_id: z.coerce
        .bigint()
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ examples: [1] }),
      start_amount_excluding_tax: z.coerce
        .bigint()
        .pipe(z.int64().min(-999999999999n).max(999999999999n))
        .exactOptional(),
      end_amount_excluding_tax: z.coerce
        .bigint()
        .pipe(z.int64().min(-999999999999n).max(999999999999n))
        .exactOptional(),
      'business_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .length(26)
              .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        )
        .exactOptional(),
      other_cost_no: z
        .string()
        .meta({ examples: ['OC-2024-0001'] })
        .exactOptional(),
      canceled: z.stringbool().default(false).exactOptional(),
      start_last_updated_date: z.iso
        .date()
        .meta({ examples: ['2025-01-01'] })
        .exactOptional(),
      end_last_updated_date: z.iso
        .date()
        .meta({ examples: ['2025-05-01'] })
        .exactOptional(),
      start_incurred_date: z.iso
        .date()
        .meta({ examples: ['2025-01-01'] })
        .exactOptional(),
      end_incurred_date: z.iso
        .date()
        .meta({ examples: ['2025-12-31'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(2147483647),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({ other_costs: z.array(OtherCostDetailSchema), meta: PaginationMetaSchema }),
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
    z.intersection(
      WithCompanyIdSchema,
      z.strictObject({
        business_id: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
          .exactOptional(),
        amount_excluding_tax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ description: '税抜金額', examples: [10000] }),
        incurred_date: z.iso.date().meta({ description: '発生日', examples: ['2025-04-01'] }),
        memo: z
          .string()
          .nullable()
          .meta({ description: 'メモ', examples: ['その他原価メモ'] })
          .exactOptional(),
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
    z.object({
      id: z
        .string()
        .length(26)
        .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      company_id: z.coerce
        .bigint()
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ examples: [1] }),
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
    z.object({
      id: z
        .string()
        .length(26)
        .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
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
    z.object({
      id: z
        .string()
        .length(26)
        .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      company_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '事業所ID', examples: [1] }),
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
    z.object({
      id: z
        .string()
        .length(26)
        .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      company_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '事業所ID', examples: [1] }),
    }),
  )
  .output(OtherCostMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
