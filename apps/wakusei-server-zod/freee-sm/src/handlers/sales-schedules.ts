import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  ReportingSectionIdsSchema,
  SalesScheduleActualizationResultSchema,
  SalesScheduleDetailSchema,
  SalesScheduleDigestSchema,
  SalesScheduleMinimalResponseSchema,
} from '../components'

export const getSalesSchedules = os
  .route({
    method: 'GET',
    path: '/sales_schedules',
    tags: ['sales_schedules'],
    summary: '売上予定一覧',
    description:
      '<h2 id="">概要</h2>\n<p>売上予定の一覧を取得します。\n登録されている売上予定情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する売上予定のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>periodic_sales_id : 定期売上IDで絞込</p>\n</li>\n<li>\n<p>start_scheduled_date : 売上予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_scheduled_date : 売上予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>start_bills_on : 請求予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_bills_on : 請求予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_collects_on : 入金予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_collects_on : 入金予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>reporting_section_ids : 担当部門ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>start_last_updated_date : 変更日時(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 変更日時(絞り込み終了)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
    successDescription: '売上予定一覧のレスポンス',
  })
  .input(
    z.object({
      company_id: z.coerce
        .bigint()
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ examples: [1] }),
      periodic_sales_id: z
        .string()
        .length(26)
        .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      start_scheduled_date: z.iso
        .date()
        .meta({ examples: ['2025-01-01'] })
        .exactOptional(),
      end_scheduled_date: z.iso
        .date()
        .meta({ examples: ['2025-12-31'] })
        .exactOptional(),
      'customer_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [12345] }),
          ),
        )
        .exactOptional(),
      start_bills_on: z.iso
        .date()
        .meta({ examples: ['2025-01-01'] })
        .exactOptional(),
      end_bills_on: z.iso
        .date()
        .meta({ examples: ['2025-12-31'] })
        .exactOptional(),
      start_collects_on: z.iso
        .date()
        .meta({ examples: ['2025-01-01'] })
        .exactOptional(),
      end_collects_on: z.iso
        .date()
        .meta({ examples: ['2025-12-31'] })
        .exactOptional(),
      'charge_employee_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [1001] }),
          ),
        )
        .exactOptional(),
      'charge_member_ids[]': z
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
      'reporting_section_ids[]': ReportingSectionIdsSchema.exactOptional(),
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
      start_last_updated_date: z.iso
        .date()
        .meta({ examples: ['2025-01-01'] })
        .exactOptional(),
      end_last_updated_date: z.iso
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
    z.strictObject({
      sales_schedules: z.array(SalesScheduleDigestSchema).meta({ description: '売上予定一覧' }),
      meta: PaginationMetaSchema.meta({ description: 'ページネーション情報' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSalesSchedulesId = os
  .route({
    method: 'GET',
    path: '/sales_schedules/{id}',
    tags: ['sales_schedules'],
    summary: '売上予定詳細取得',
    description:
      '<h2 id="">概要</h2>\n<p>指定されたIDの売上予定の詳細情報を取得します。\n指定された売上予定が既に売上として計上済みの場合、303 See Otherを返却し、Locationヘッダーに計上済み売上の詳細取得APIのURLを設定します。\n</p>',
    successDescription: '売上予定詳細取得のレスポンス',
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
  .output(SalesScheduleDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSalesSchedulesId = os
  .route({
    method: 'DELETE',
    path: '/sales_schedules/{id}',
    tags: ['sales_schedules'],
    summary: '売上予定削除',
    description: '指定されたIDの売上予定を削除します。',
    successDescription: '売上予定削除のレスポンス',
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
  .output(SalesScheduleMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSalesSchedulesId = os
  .route({
    method: 'PATCH',
    path: '/sales_schedules/{id}',
    tags: ['sales_schedules'],
    summary: '売上予定更新',
    description:
      '<h2 id="">概要</h2>\n<p>指定されたIDの売上予定を更新します。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>subject : 件名</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>scheduled_date : 売上予定日</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求の管理</p>\n</li>\n<li>\n<p>bills_on : 請求予定日</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on : 入金予定日</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>',
    successDescription: '売上予定更新のレスポンス',
  })
  .input(
    z.object({
      id: z
        .string()
        .length(26)
        .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  )
  .output(SalesScheduleMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSalesSchedulesIdActualization = os
  .route({
    method: 'POST',
    path: '/sales_schedules/{id}/actualization',
    tags: ['sales_schedules'],
    summary: '売上予定の売上計上',
    description: '指定されたIDの売上予定を売上として計上します。',
    successStatus: 201,
    successDescription: '売上予定計上のレスポンス',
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
  .output(SalesScheduleActualizationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
