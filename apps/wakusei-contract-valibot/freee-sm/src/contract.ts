import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdvanceReceiptDetailSchema,
  AdvanceReceiptDigestSchema,
  AdvanceReceiptMinimalResponseSchema,
  AdvanceReceiptPeriodicReductionResultSchema,
  AdvanceReceiptReductionResultSchema,
  AdvanceReceiptRequestBaseSchema,
  AmountSetRateSchema,
  AmountSetSchema,
  BillingCreatingMethodTypeSchema,
  BillingCreatingMethodTypeWithNoneSchema,
  BusinessDetailSchema,
  BusinessDigestSchema,
  BusinessMinimalResponseSchema,
  BusinessPhase2Schema,
  BusinessRequestBaseSchema,
  CollectionMethodTypeWithNoneSchema,
  CostBudgetCreateRequestDetailSchema,
  CostBudgetDetailSchema,
  CostBudgetMinimalResponseSchema,
  CustomFieldDefinitionSchema,
  DealLineTypeSchema,
  DeliveryDetailSchema,
  DeliveryDigestSchema,
  DeliveryMinimalResponseSchema,
  DeliveryRequestBaseSchema,
  Employee2Schema,
  MasterItemSchema,
  MasterMemberSchema,
  OtherCostDetailSchema,
  OtherCostMinimalResponseSchema,
  PaginationMetaSchema,
  PeriodicSaleDigestSchema,
  PeriodicSaleLineDetailSchema,
  PeriodicSaleMinimalResponseSchema,
  PeriodicSaleRequestBaseSchema,
  ProcurementDetailSchema,
  ProcurementDigestSchema,
  ProcurementMinimalResponseSchema,
  ProcurementRequestBaseSchema,
  PurchaseOrderDetailSchema,
  PurchaseOrderDigestSchema,
  PurchaseOrderMinimalResponseSchema,
  PurchaseOrderRequestBaseSchema,
  QuotationDetailSchema,
  QuotationListItemSchema,
  QuotationMinimalResponseSchema,
  QuotationRequestBaseSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdsSchema,
  SaleDetailSchema,
  SaleDigestSchema,
  SaleMinimalResponseSchema,
  SaleRequestBaseSchema,
  SalesEntrySchema,
  SalesOrderDetailSchema,
  SalesOrderDigestSchema,
  SalesOrderMinimalResponseSchema,
  SalesOrderRequestBaseSchema,
  SalesProgression2Schema,
  SalesScheduleActualizationResultSchema,
  SalesScheduleDetailSchema,
  SalesScheduleDigestSchema,
  SalesScheduleMinimalResponseSchema,
  ScheduledDateRuleSchema,
  WithCompanyIdSchema,
} from './components'

export const contract = {
  getBusinesses: oc
    .route({
      method: 'GET',
      path: '/businesses',
      tags: ['businesses'],
      summary: '案件一覧',
      description:
        '<h2 id="">概要</h2>\n<p>案件の一覧を取得します。\n登録されている案件情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する案件のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_business_date : 案件登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_business_date : 案件登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 案件更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 案件更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>sales_progression_ids : 受注確度ID(複数指定可)</p>\n</li>\n<li>\n<p>business_phase_ids : 案件フェーズID(複数指定可)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>code : 案件コード</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '案件一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_business_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_business_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'sales_progression_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01K35WX4YTCRD5KG58GGWEV8JT'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
              ),
            ),
          ),
        ),
        'business_phase_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01K35WX4YTCRD5KG58GGWEV8JT'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
              ),
            ),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['B-0000000003'] }))),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ businesses: v.array(BusinessDigestSchema), meta: PaginationMetaSchema }),
    ),
  postBusinesses: oc
    .route({
      method: 'POST',
      path: '/businesses',
      tags: ['businesses'],
      summary: '案件登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい案件を登録します。\n顧客との商談や受注案件を管理するための案件情報を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>name : 案件名称</p>\n</li>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>code : 案件コード</p>\n</li>\n<li>\n<p>business_date : 案件登録日</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>prospect_sales_order : 受注見込</p>\n</li>\n<li>\n<p>sales_progression_id : 受注確度ID</p>\n</li>\n<li>\n<p>scheduled_completion_date : 完了予定日</p>\n</li>\n<li>\n<p>completion_date : 完了日</p>\n</li>\n<li>\n<p>business_phase_id : 案件フェーズID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>common_business_id : 案件マスタID</p>\n</li>\n<li>\n<p>custom_fields : カスタム項目</p>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '案件登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        BusinessRequestBaseSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) => ['name'].every((key) => Object.hasOwn(input, key))),
        ),
      ]),
    )
    .output(BusinessMinimalResponseSchema),
  getBusinessesId: oc
    .route({
      method: 'GET',
      path: '/businesses/{id}',
      tags: ['businesses'],
      summary: '案件詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの案件の詳細情報を取得します。\n案件の基本情報に加えて、粗利や売上情報などの詳細な集計情報も取得できます。\n</p>',
      successDescription: '案件詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(BusinessDetailSchema),
  patchBusinessesId: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{id}',
      tags: ['businesses'],
      summary: '案件更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの案件を更新します。\n案件の基本情報、受注見込、完了予定日などを部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li><p>name : 案件名称</p></li>\n<li><p>code : 案件コード</p></li>\n<li><p>business_date : 案件登録日</p></li>\n<li><p>charge_employee_id : 社内担当者の従業員ID</p></li>\n<li><p>charge_member_id : 社内担当者のメンバーID</p></li>\n<li><p>customer_id : 顧客の取引先ID</p></li>\n<li><p>prospect_sales_order : 受注見込</p></li>\n<li><p>sales_progression_id : 受注確度ID</p></li>\n<li><p>scheduled_completion_date : 完了予定日</p></li>\n<li><p>completion_date : 完了日</p></li>\n<li><p>business_phase_id : 案件フェーズID</p></li>\n<li><p>reporting_section_id : 担当部門ID</p></li>\n<li><p>internal_memo : 社内メモ</p></li>\n<li><p>custom_fields : カスタム項目(指定した場合、既存のカスタム項目は全て削除され、新しいカスタム項目に置き換えられます)</p></li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<p>※custom_fieldsを指定した場合、リクエストに含まれないカスタム項目はnullとして扱われます。必須のカスタム項目が指定されていない場合はバリデーションエラーになります。</p>\n<p>※common_business_id（案件マスタID）はこのAPIでは更新できません。紐付け済みの案件に対して既存と異なる値を指定した場合はエラーになります。</p>',
      successDescription: '案件更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(BusinessMinimalResponseSchema),
  postBusinessesIdCancellation: oc
    .route({
      method: 'POST',
      path: '/businesses/{id}/cancellation',
      tags: ['businesses'],
      summary: '案件取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの案件を取り消します。\n</p>',
      successDescription: '案件取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(BusinessMinimalResponseSchema),
  postBusinessesIdClose: oc
    .route({
      method: 'POST',
      path: '/businesses/{id}/close',
      tags: ['businesses'],
      summary: '案件ロック',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの案件をロックします。\n</p>',
      successDescription: '案件ロックのレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(BusinessMinimalResponseSchema),
  postBusinessesIdReopen: oc
    .route({
      method: 'POST',
      path: '/businesses/{id}/reopen',
      tags: ['businesses'],
      summary: '案件ロック解除',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの案件ロックを解除します。\n</p>',
      successDescription: '案件ロック解除のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(BusinessMinimalResponseSchema),
  getCostBudgets: oc
    .route({
      method: 'GET',
      path: '/cost_budgets',
      tags: ['cost_budgets'],
      summary: '原価予算一覧',
      description:
        '<h2 id="">概要</h2>\n<p>原価予算の一覧を取得します。\n登録されている原価予算情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する原価予算のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li><p>type : 原価種別 (procurement, external_procurement, other_cost)</p></li>\n<li><p>start_amount_excluding_tax : 金額(税抜):下限</p></li>\n<li><p>end_amount_excluding_tax : 金額(税抜):上限</p></li>\n<li><p>start_date_period : 発生予定期間:開始日(yyyy-mm-dd)</p></li>\n<li><p>end_date_period : 発生予定期間:終了日(yyyy-mm-dd)</p></li>\n<li><p>master_item_ids : 商品ID(複数指定可)</p></li>\n<li><p>start_quantity : 数量:下限</p></li>\n<li><p>end_quantity : 数量:上限</p></li>\n<li><p>start_unit_price : 単価:下限</p></li>\n<li><p>end_unit_price : 単価:上限</p></li>\n<li><p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p></li>\n<li><p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p></li>\n<li><p>reporting_section_ids : 担当部門ID(複数指定可)</p></li>\n<li><p>supplier_ids : 仕入先の取引先ID(複数指定可)</p></li>\n<li><p>payment_partner_ids : 支払先の取引先ID(複数指定可)</p></li>\n<li><p>accounting_reporting_section_ids : 会計計上部門ID(複数指定可)</p></li>\n<li><p>item_tag_ids : 会計品目タグID(複数指定可)</p></li>\n<li><p>segment_tag_1_ids : セグメントタグ1 ID(複数指定可)</p></li>\n<li><p>segment_tag_2_ids : セグメントタグ2 ID(複数指定可)</p></li>\n<li><p>segment_tag_3_ids : セグメントタグ3 ID(複数指定可)</p></li>\n<li><p>business_ids : 案件ID(複数指定可)</p></li>\n<li><p>cost_budget_no : 原価予算No.</p></li>\n<li><p>start_last_updated_date : 更新日(絞り込み開始)</p></li>\n<li><p>end_last_updated_date : 更新日(絞り込み終了)</p></li>\n<li><p>canceled : 取消状態(デフォルト:false)</p></li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '原価予算一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['procurement', 'external_procurement', 'other_cost']),
            v.metadata({ examples: ['procurement'] }),
          ),
        ),
        start_amount_excluding_tax: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                maximum: 999999999999,
                minimum: -999999999999,
                examples: [100],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-999999999999n),
                v.maxValue(999999999999n),
              ),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        end_amount_excluding_tax: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                maximum: 999999999999,
                minimum: -999999999999,
                examples: [1000],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-999999999999n),
                v.maxValue(999999999999n),
              ),
            ),
            v.metadata({ examples: [1000] }),
          ),
        ),
        start_date_period: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-04-01'] }),
          ),
        ),
        end_date_period: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-06-30'] }),
          ),
        ),
        'master_item_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        start_quantity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                maximum: 99999999,
                minimum: -99999999,
                examples: [1],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-99999999n),
                v.maxValue(99999999n),
              ),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        end_quantity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                maximum: 99999999,
                minimum: -99999999,
                examples: [100],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-99999999n),
                v.maxValue(99999999n),
              ),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        start_unit_price: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                maximum: 999999999999,
                minimum: -999999999999,
                examples: [100],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-999999999999n),
                v.maxValue(999999999999n),
              ),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        end_unit_price: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                maximum: 999999999999,
                minimum: -999999999999,
                examples: [10000],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-999999999999n),
                v.maxValue(999999999999n),
              ),
            ),
            v.metadata({ examples: [10000] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'reporting_section_ids[]': v.optional(ReportingSectionIdsSchema),
        'supplier_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'payment_partner_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1002],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1002],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1002] }),
              ),
            ),
          ),
        ),
        'accounting_reporting_section_ids[]': v.optional(ReportingSectionIdsSchema),
        'item_tag_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [2001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [2001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [2001] }),
              ),
            ),
          ),
        ),
        'segment_tag_1_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'segment_tag_2_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'segment_tag_3_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        cost_budget_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['CB-2024-0001'] }))),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ cost_budgets: v.array(CostBudgetDetailSchema), meta: PaginationMetaSchema }),
    ),
  postCostBudgets: oc
    .route({
      method: 'POST',
      path: '/cost_budgets',
      tags: ['cost_budgets'],
      summary: '原価予算登録',
      description:
        '<h2 id="">概要</h2>\n<p>原価予算を新規登録します。\n<code>type</code> で原価種別を指定してください。<code>procurement</code>（仕入）はリクエストスキーマが異なります。<code>external_procurement</code>（外部仕入）と <code>other_cost</code>（その他原価）は同じリクエストスキーマを使用します。\n</p>\n<h2 id="_2">定義</h2>\n<h3 id="_3">全type共通フィールド</h3>\n<ul>\n<li><p>type (必須) : 原価種別 (procurement: 仕入, external_procurement: 外部仕入, other_cost: その他原価)</p></li>\n<li><p>period_from_date (必須) : 期間開始日</p></li>\n<li><p>period_to_date (必須) : 期間終了日。period_from_date と両方必須。</p></li>\n<li><p>business_id : 案件ID</p></li>\n<li><p>memo : 備考</p></li>\n<li><p>charge_employee_id : 社内担当者ID</p></li>\n<li><p>charge_member_id : 社内担当者のメンバーID</p></li>\n<li><p>reporting_section_id : 担当部門ID</p></li>\n</ul>\n<h3 id="_4">type=procurement 固有フィールド</h3>\n<ul>\n<li><p>quantity (必須) : 数量</p></li>\n<li><p>unit_price (必須) : 単価</p></li>\n<li><p>deal_line_type_id (必須) : 明細取引タイプID</p></li>\n<li><p>supplier_id : 仕入先ID</p></li>\n<li><p>payment_partner_id : 支払先ID</p></li>\n<li><p>uom_name : 単位</p></li>\n<li><p>master_item_id : 商品ID</p></li>\n<li><p>accounting_reporting_section_id : 会計計上部門ID</p></li>\n<li><p>item_tag_id : 会計品目タグID</p></li>\n<li><p>memo_tag_ids : メモタグID（複数指定可）</p></li>\n<li><p>segment_tag_1_id : セグメントタグ1ID</p></li>\n<li><p>segment_tag_2_id : セグメントタグ2ID</p></li>\n<li><p>segment_tag_3_id : セグメントタグ3ID</p></li>\n</ul>\n<h3 id="_5">type=external_procurement / type=other_cost 固有フィールド</h3>\n<ul>\n<li><p>amount_excluding_tax (必須) : 金額(税抜)</p></li>\n</ul>',
      successStatus: 201,
      successDescription: '原価予算登録のレスポンス',
    })
    .input(v.intersect([WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema]))
    .output(CostBudgetMinimalResponseSchema),
  getCostBudgetsId: oc
    .route({
      method: 'GET',
      path: '/cost_budgets/{id}',
      tags: ['cost_budgets'],
      summary: '原価予算詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの原価予算の詳細情報を取得します。\n</p>',
      successDescription: '原価予算詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(CostBudgetDetailSchema),
  patchCostBudgetsId: oc
    .route({
      method: 'PATCH',
      path: '/cost_budgets/{id}',
      tags: ['cost_budgets'],
      summary: '原価予算更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの原価予算を更新します。\n原価種別に応じて使用可能なフィールドが異なります。\n送信したフィールドのみ更新されます。\nなお原価種別を変更することはできません。\n</p>\n<h2 id="_2">定義</h2>\n<h3 id="_3">全type共通フィールド</h3>\n<ul>\n<li><p>period_from_date : 期間開始日。period_to_date と両方同時に送信する必要がある。</p></li>\n<li><p>period_to_date : 期間終了日。period_from_date と両方同時に送信する必要がある。</p></li>\n<li><p>business_id : 案件ID</p></li>\n<li><p>memo : 備考</p></li>\n<li><p>charge_employee_id : 社内担当者ID</p></li>\n<li><p>charge_member_id : 社内担当者のメンバーID</p></li>\n<li><p>reporting_section_id : 担当部門ID</p></li>\n</ul>\n<h3 id="_4">type=procurement 固有フィールド（外部仕入・その他原価では送信不可）</h3>\n<ul>\n<li><p>quantity : 数量</p></li>\n<li><p>unit_price : 単価</p></li>\n<li><p>deal_line_type_id : 明細取引タイプID</p></li>\n<li><p>supplier_id : 仕入先ID</p></li>\n<li><p>payment_partner_id : 支払先ID</p></li>\n<li><p>uom_name : 単位</p></li>\n<li><p>master_item_id : 商品ID</p></li>\n<li><p>accounting_reporting_section_id : 会計計上部門ID</p></li>\n<li><p>item_tag_id : 会計品目タグID</p></li>\n<li><p>memo_tag_ids : メモタグID（複数指定可）</p></li>\n<li><p>segment_tag_1_id : セグメントタグ1ID</p></li>\n<li><p>segment_tag_2_id : セグメントタグ2ID</p></li>\n<li><p>segment_tag_3_id : セグメントタグ3ID</p></li>\n</ul>\n<h3 id="_5">type=external_procurement / type=other_cost 固有フィールド（仕入では送信不可）</h3>\n<ul>\n<li><p>amount_excluding_tax : 金額(税抜)</p></li>\n</ul>',
      successDescription: '原価予算更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(CostBudgetMinimalResponseSchema),
  postCostBudgetsIdCancellation: oc
    .route({
      method: 'POST',
      path: '/cost_budgets/{id}/cancellation',
      tags: ['cost_budgets'],
      summary: '原価予算取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの原価予算を取り消します。\n</p>',
      successDescription: '原価予算取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(CostBudgetMinimalResponseSchema),
  getMasterBusinessPhases: oc
    .route({
      method: 'GET',
      path: '/master/business_phases',
      tags: ['master'],
      summary: '案件フェーズ一覧',
      description:
        '<h2 id="">概要</h2>\n<p>案件フェーズ一覧を取得します。\n使用可能なもののみを返却します。\n</p>',
      successDescription: '案件一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(v.strictObject({ business_phases: v.array(BusinessPhase2Schema) })),
  getMasterSalesProgressions: oc
    .route({
      method: 'GET',
      path: '/master/sales_progressions',
      tags: ['master'],
      summary: '受注確度一覧',
      description:
        '<h2 id="">概要</h2>\n<p>受注確度情報を取得します。\n使用可能なもののみを返却します。\n</p>',
      successDescription: '営業進捗一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(v.strictObject({ sales_progressions: v.array(SalesProgression2Schema) })),
  getMasterItems: oc
    .route({
      method: 'GET',
      path: '/master/items',
      tags: ['master'],
      summary: '商品一覧',
      description:
        '<h2 id="">概要</h2>\n<p>商品情報を取得します。\n使用可能なもののみを返却します。\n</p>',
      successDescription: '商品一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        type: v.picklist(['sales', 'procurement']),
      }),
    )
    .output(v.strictObject({ items: v.array(MasterItemSchema) })),
  getMasterDealLineTypes: oc
    .route({
      method: 'GET',
      path: '/master/deal_line_types',
      tags: ['master'],
      summary: '明細取引タイプ一覧',
      description:
        '<h2 id="">概要</h2>\n<p>明細取引タイプ一覧を取得します。\n使用停止中のものはレスポンスに含まれません。\n</p>',
      successDescription: '明細取引タイプ一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        type: v.picklist(['sales', 'procurement']),
      }),
    )
    .output(v.strictObject({ deal_line_types: v.array(DealLineTypeSchema) })),
  getMasterEmployees: oc
    .route({
      method: 'GET',
      path: '/master/employees',
      tags: ['master'],
      summary: '従業員一覧',
      description:
        '<h2 id="">概要</h2>\n<p>従業員一覧を取得します。\n使用可能なもののみを返却します。\n</p>',
      successDescription: '従業員一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(v.strictObject({ employees: v.array(Employee2Schema) })),
  getMasterMembers: oc
    .route({
      method: 'GET',
      path: '/master/members',
      tags: ['master'],
      summary: 'メンバー一覧',
      description:
        '<h2 id="">概要</h2>\n<p>メンバー一覧を取得します。\n使用可能なもののみを返却します。\n</p>',
      successDescription: 'メンバー一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(v.strictObject({ members: v.array(MasterMemberSchema) })),
  getMasterCustomFieldsBusinessDefinitions: oc
    .route({
      method: 'GET',
      path: '/master/custom_fields/business/definitions',
      tags: ['master'],
      summary: '案件カスタム項目定義一覧',
      description:
        '<h2 id="">概要</h2>\n<p>\nカスタム項目定義の一覧を取得します。\n使用可能なもののみを返却します。\n</p>\n\n<h3>入力形式の一覧</h3>\n<ul>\n  <li><code>text</code>: 一行テキスト</li>\n  <li><code>textarea</code>: 複数行テキスト</li>\n  <li><code>amount</code>: 金額</li>\n  <li><code>quantity</code>: 数量</li>\n  <li><code>number</code>: 数値</li>\n  <li><code>date</code>: 日付</li>\n  <li><code>enum</code>: プルダウン</li>\n  <li><code>partner</code>: 取引先</li>\n  <li><code>section</code>: 部門</li>\n  <li><code>master_item</code>: 商品</li>\n  <li><code>member</code>: メンバー</li>\n</ul>',
      successDescription: 'カスタム項目定義一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(v.strictObject({ custom_field_definitions: v.array(CustomFieldDefinitionSchema) })),
  getPurchaseOrders: oc
    .route({
      method: 'GET',
      path: '/purchase_orders',
      tags: ['purchase_orders'],
      summary: '発注一覧',
      description:
        '<h2 id="">概要</h2>\n<p>発注の一覧を取得します。\n登録されている発注情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する発注のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_registered_date : 発注登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 発注登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 発注更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 発注更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_purchase_order_date : 発注日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_purchase_order_date : 発注日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>supplier_ids : 仕入先の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>purchase_order_no : 発注No.</p>\n</li>\n<li>\n<p>payment_status : 支払ステータス</p>\n</li>\n<li>\n<p>issued : 送付ステータス</p>\n</li>\n<li>\n<p>procurement_status : 仕入ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '発注一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_purchase_order_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_purchase_order_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'supplier_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        purchase_order_no: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['PO-2024-0001'] })),
        ),
        payment_status: v.optional(
          v.pipe(
            v.picklist(['none', 'not_settled', 'partially_settled', 'settled']),
            v.metadata({ examples: ['not_settled'] }),
          ),
        ),
        issued: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        procurement_status: v.optional(
          v.pipe(
            v.picklist(['not_sold', 'partially_sold', 'sold']),
            v.metadata({ examples: ['not_sold'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        purchase_orders: v.array(PurchaseOrderDigestSchema),
        meta: PaginationMetaSchema,
      }),
    ),
  postPurchaseOrders: oc
    .route({
      method: 'POST',
      path: '/purchase_orders',
      tags: ['purchase_orders'],
      summary: '発注登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい発注を登録します。\n仕入先への発注情報を登録し、発注書の発行や仕入への引き継ぎに利用できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>purchase_order_date : 発注日</p>\n</li>\n<li>\n<p>supplier_id : 仕入先の取引先ID</p>\n</li>\n<li>\n<p>payment_method_type : 支払方法</p>\n</li>\n<li>\n<p>payment_partner_id : 支払先の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>is_qualified_invoice_issuer : 適格請求書発行事業者該当フラグ</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 発注タイトル</p>\n</li>\n<li>\n<p>procurements_on : 仕入予定日</p>\n</li>\n<li>\n<p>delivery_deadline : 納品期限日</p>\n</li>\n<li>\n<p>delivery_location : 納品場所</p>\n</li>\n<li>\n<p>purchase_order_note : 発注書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>purchase_order_template_id : 発注書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>purchase_order_subject : 発注書件名</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報 ※Web画面とは異なり、仕入先マスタからの自動補完は行われません。指定しない場合は全ての項目がnullとして登録されます。</p>\n</li>\n<li>\n<p>payments_on : 支払予定日</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<h3>適格請求書発行事業者該当フラグ(is_qualified_invoice_issuer)について</h3>\n<p>本フラグの登録時の挙動は、freee会計の「税区分の設定 &gt; インボイス制度関連 &gt; 買い手側対応機能」の設定状況によって変わります。リクエストでの指定値がそのまま登録されるとは限りません。</p>\n<p>登録された値は、免税事業者からの仕入れに係る経過措置に対応した税区分を利用するかどうかの判定に使われます。</p>\n<ul>\n<li><p>買い手側対応機能を「使用しない」に設定している場合、経過措置の判定を行わないため、リクエストでの指定値は無視され、常に true が登録されます。</p></li>\n<li>\n<p>買い手側対応機能を「使用する」に設定している場合は、以下の通りです。</p>\n<ul>\n<li><p>リクエストで値を指定した場合は、その値が登録されます。</p></li>\n<li>\n<p>値を指定しなかった場合（null を指定した場合、または項目自体を省略した場合）は、「適格チェックボックスと税区分」の設定に従って値が決まります。</p>\n<ul>\n<li><p>「取引先情報と連携」が「連携する」になっている場合は、仕入先に指定した取引先に設定されている値が登録されます。</p></li>\n<li><p>それ以外の場合は、同設定のデフォルト値が登録されます。</p></li>\n</ul>\n</li>\n</ul>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '発注登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'purchase_order_date',
              'supplier_id',
              'payment_method_type',
              'payment_partner_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        PurchaseOrderRequestBaseSchema,
      ]),
    )
    .output(PurchaseOrderMinimalResponseSchema),
  getPurchaseOrdersId: oc
    .route({
      method: 'GET',
      path: '/purchase_orders/{id}',
      tags: ['purchase_orders'],
      summary: '発注詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの発注の詳細情報を取得します。\n発注の基本情報に加えて、明細情報や各種ステータスなどの詳細な情報も取得できます。\n</p>',
      successDescription: '発注詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(PurchaseOrderDetailSchema),
  patchPurchaseOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/purchase_orders/{id}',
      tags: ['purchase_orders'],
      summary: '発注更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの発注を更新します。\n発注の基本情報を部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>branch_no : 枝番</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 発注タイトル</p>\n</li>\n<li>\n<p>purchase_order_date : 発注日</p>\n</li>\n<li>\n<p>supplier_id : 仕入先の取引先ID</p>\n</li>\n<li>\n<p>is_qualified_invoice_issuer : 適格請求書発行事業者該当フラグ</p>\n</li>\n<li>\n<p>procurements_on : 仕入予定日</p>\n</li>\n<li>\n<p>delivery_deadline : 納品期限日</p>\n</li>\n<li>\n<p>delivery_location : 納品場所</p>\n</li>\n<li>\n<p>purchase_order_note : 発注書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>purchase_order_template_id : 発注書テンプレートID</p>\n</li>\n<li>\n<p>purchase_order_subject : 発注書件名</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報（指定した場合、既存の宛先情報は全て削除され、新しい宛先情報に置き換えられます）</p>\n</li>\n<li>\n<p>payments_on : 支払予定日</p>\n</li>\n<li>\n<p>payment_method_type : 支払方法</p>\n</li>\n<li>\n<p>payment_partner_id : 支払先の取引先ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<p>※recipient_addressを指定した場合、リクエストに含まれない項目はnullとして扱われます。</p>\n<h2 id="_3">注意点</h2>\n<h3>適格請求書発行事業者該当フラグ(is_qualified_invoice_issuer)について</h3>\n<p>本フラグの登録時の挙動は、freee会計の「税区分の設定 &gt; インボイス制度関連 &gt; 買い手側対応機能」の設定状況によって変わります。リクエストでの指定値がそのまま登録されるとは限りません。</p>\n<p>登録された値は、免税事業者からの仕入れに係る経過措置に対応した税区分を利用するかどうかの判定に使われます。</p>\n<ul>\n<li><p>買い手側対応機能を「使用しない」に設定している場合、経過措置の判定を行わないため、リクエストでの指定値は無視され、常に true が登録されます。</p></li>\n<li>\n<p>買い手側対応機能を「使用する」に設定している場合は、以下の通りです。</p>\n<ul>\n<li><p>リクエストで値を指定した場合は、その値が登録されます。</p></li>\n<li>\n<p>値を指定しなかった場合（null を指定した場合、または項目自体を省略した場合）は、「適格チェックボックスと税区分」の設定に従って値が決まります。</p>\n<ul>\n<li><p>「取引先情報と連携」が「連携する」になっている場合は、仕入先に指定した取引先に設定されている値が登録されます。</p></li>\n<li><p>それ以外の場合は、同設定のデフォルト値が登録されます。</p></li>\n</ul>\n</li>\n</ul>\n</li>\n</ul>',
      successDescription: '発注更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(PurchaseOrderMinimalResponseSchema),
  postPurchaseOrdersIdCancellation: oc
    .route({
      method: 'POST',
      path: '/purchase_orders/{id}/cancellation',
      tags: ['purchase_orders'],
      summary: '発注取消',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの発注を取り消します。</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n</ul>',
      successDescription: '発注取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(PurchaseOrderMinimalResponseSchema),
  getQuotations: oc
    .route({
      method: 'GET',
      path: '/quotations',
      tags: ['quotations'],
      summary: '見積一覧',
      description:
        '<h2 id="">概要</h2>\n<p>見積の一覧を取得します。\n登録されている見積情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する見積のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_registered_date : 見積登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 見積登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 見積更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 見積更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_quotation_date : 見積日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_quotation_date : 見積日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>quotation_no : 見積No.</p>\n</li>\n<li>\n<p>quotation_status : 見積ステータス</p>\n</li>\n<li>\n<p>billing_status : 請求書送付ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '見積一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_quotation_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_quotation_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        quotation_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q-2024-0001'] }))),
        start_gross_profit_amount_excluding_tax: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                format: 'double',
                minimum: -999999999999,
                maximum: 999999999999,
                examples: [10000],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-999999999999),
              v.maxValue(999999999999),
            ),
            v.metadata({ examples: [10000] }),
          ),
        ),
        end_gross_profit_amount_excluding_tax: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                format: 'double',
                minimum: -999999999999,
                maximum: 999999999999,
                examples: [500000],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-999999999999),
              v.maxValue(999999999999),
            ),
            v.metadata({ examples: [500000] }),
          ),
        ),
        start_gross_profit_rate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                format: 'double',
                minimum: -99999.999,
                maximum: 99999.999,
                examples: [10],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-99999.999),
              v.maxValue(99999.999),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        end_gross_profit_rate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                format: 'double',
                minimum: -99999.999,
                maximum: 99999.999,
                examples: [50],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-99999.999),
              v.maxValue(99999.999),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        quotation_status: v.optional(
          v.pipe(
            v.picklist(['unanswered', 'order_received', 'order_lost']),
            v.metadata({ examples: ['unanswered'] }),
          ),
        ),
        billing_status: v.optional(
          v.pipe(
            v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
            v.metadata({ examples: ['not_billed'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ quotations: v.array(QuotationListItemSchema), meta: PaginationMetaSchema }),
    ),
  postQuotations: oc
    .route({
      method: 'POST',
      path: '/quotations',
      tags: ['quotations'],
      summary: '見積登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい見積を登録します。\n顧客への見積情報を登録し、見積書の発行や受注への引き継ぎに利用できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>quotation_date : 見積日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 見積タイトル</p>\n</li>\n<li>\n<p>expires_on : 有効期限日</p>\n</li>\n<li>\n<p>delivery_deadline : 納品期限日</p>\n</li>\n<li>\n<p>delivery_location : 納品場所</p>\n</li>\n<li>\n<p>quotation_template_id : 見積書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>quotation_subject : 見積書件名</p>\n</li>\n<li>\n<p>quotation_note : 見積書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報 ※Web画面とは異なり、顧客マスタからの自動補完は行われません。指定しない場合は全ての項目がnullとして登録されます。</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '見積登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        QuotationRequestBaseSchema,
      ]),
    )
    .output(QuotationMinimalResponseSchema),
  getQuotationsId: oc
    .route({
      method: 'GET',
      path: '/quotations/{id}',
      tags: ['quotations'],
      summary: '見積詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの見積の詳細情報を取得します。\n見積の基本情報に加えて、明細情報や各種ステータスなどの詳細な情報も取得できます。\n</p>',
      successDescription: '見積詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(QuotationDetailSchema),
  patchQuotationsId: oc
    .route({
      method: 'PATCH',
      path: '/quotations/{id}',
      tags: ['quotations'],
      summary: '見積更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの見積を更新します。\n見積の基本情報を部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 見積タイトル</p>\n</li>\n<li>\n<p>quotation_date : 見積日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>expires_on : 有効期限日</p>\n</li>\n<li>\n<p>delivery_deadline : 納品期限日</p>\n</li>\n<li>\n<p>delivery_location : 納品場所</p>\n</li>\n<li>\n<p>quotation_template_id : 見積書テンプレートID</p>\n</li>\n<li>\n<p>quotation_subject : 見積書件名</p>\n</li>\n<li>\n<p>quotation_note : 見積書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報（指定した場合、既存の宛先情報は全て削除され、新しい宛先情報に置き換えられます）</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>branch_no : 枝番</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<p>※recipient_addressを指定した場合、リクエストに含まれない項目はnullとして扱われます。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>見積を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n</ul>\n<h3>見積書への反映について</h3>\n<p>発行済みの見積書がある場合、見積情報を更新しても見積書の内容には自動で反映されません。見積書の内容を更新するには、再発行が必要です。</p>',
      successDescription: '見積更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(QuotationMinimalResponseSchema),
  putQuotationsIdQuotationStatus: oc
    .route({
      method: 'PUT',
      path: '/quotations/{id}/quotation_status',
      tags: ['quotations'],
      summary: '見積ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの見積のステータスを変更します。\n見積のステータス（未受注/失注）を更新できます。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>quotation_status : 見積ステータス (未受注: unanswered, 失注: order_lost)</p>\n</li>\n</ul>\n<p>※ステータス変更は取り消されていない見積に対してのみ可能です。</p>\n<p>※受注済（order_received）への変更は本APIでは行えません。受注登録APIで対象の見積を指定して受注登録することで、見積ステータスが自動的に受注済へ更新されます。</p>',
      successDescription: '見積ステータス変更のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(QuotationMinimalResponseSchema),
  postQuotationsIdCancellation: oc
    .route({
      method: 'POST',
      path: '/quotations/{id}/cancellation',
      tags: ['quotations'],
      summary: '見積取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの見積を取り消します。\n</p>',
      successDescription: '見積取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(QuotationMinimalResponseSchema),
  getSalesOrders: oc
    .route({
      method: 'GET',
      path: '/sales_orders',
      tags: ['sales_orders'],
      summary: '受注一覧',
      description:
        '<h2 id="">概要</h2>\n<p>受注の一覧を取得します。\n登録されている受注情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する受注のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_last_updated_date : 更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_sales_order_date : 受注日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_sales_order_date : 受注日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>sales_order_no : 受注No.</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '受注一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_sales_order_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_sales_order_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        sales_order_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SO-2024-0001'] }))),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ sales_orders: v.array(SalesOrderDigestSchema), meta: PaginationMetaSchema }),
    ),
  postSalesOrders: oc
    .route({
      method: 'POST',
      path: '/sales_orders',
      tags: ['sales_orders'],
      summary: '受注登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい受注を登録します。\n顧客からの注文情報を登録し、納品・請求・入金の予定情報を管理できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>sales_order_date : 受注日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>quotation_id : 見積ID（見積に紐づける場合）</p>\n</li>\n<li>\n<p>sales_order_subject : 受注タイトル</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>deliveries_on : 納品予定日</p>\n</li>\n<li>\n<p>accepts_on : 検収予定日</p>\n</li>\n<li>\n<p>bills_on : 請求予定日</p>\n</li>\n<li>\n<p>collects_on : 入金予定日</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>delivery_template_id : 納品書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '受注登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        SalesOrderRequestBaseSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'sales_order_date',
              'customer_id',
              'billing_creating_method_type',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
      ]),
    )
    .output(SalesOrderMinimalResponseSchema),
  getSalesOrdersId: oc
    .route({
      method: 'GET',
      path: '/sales_orders/{id}',
      tags: ['sales_orders'],
      summary: '受注詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの受注の詳細情報を取得します。\n受注の基本情報に加えて、納品・請求・入金情報などの詳細な進捗情報も取得できます。\n</p>',
      successDescription: '受注詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SalesOrderDetailSchema),
  patchSalesOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/sales_orders/{id}',
      tags: ['sales_orders'],
      summary: '受注更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの受注を更新します。\n受注の基本情報、納品・請求・入金情報などを部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>sales_order_subject : 受注タイトル</p>\n</li>\n<li>\n<p>sales_order_date : 受注日</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>sales_on : 売上予定日</p>\n</li>\n<li>\n<p>deliveries_on : 納品予定日</p>\n</li>\n<li>\n<p>accepts_on : 検収予定日</p>\n</li>\n<li>\n<p>delivery_template_id : 納品書テンプレートID</p>\n</li>\n<li>\n<p>delivery_subject : 納品書件名</p>\n</li>\n<li>\n<p>delivery_note : 納品書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求の管理</p>\n</li>\n<li>\n<p>bills_on : 請求予定日</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on : 入金予定日</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>lines : 明細リスト ※指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます。</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<p>受注を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n<li><p>明細取引タイプが変更された場合：freee販売の「明細取引タイプ」で変更可能な"税区分"、"軽減税率"の設定値</p></li>\n</ul>',
      successDescription: '受注更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(SalesOrderMinimalResponseSchema),
  postSalesOrdersIdCancellation: oc
    .route({
      method: 'POST',
      path: '/sales_orders/{id}/cancellation',
      tags: ['sales_orders'],
      summary: '受注取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの受注を取り消します。\n</p>',
      successDescription: '受注取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SalesOrderMinimalResponseSchema),
  getDeliveries: oc
    .route({
      method: 'GET',
      path: '/deliveries',
      tags: ['deliveries'],
      summary: '納品一覧',
      description:
        '<h2 id="">概要</h2>\n<p>納品の一覧を取得します。\n登録されている納品情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する納品のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_registered_date : 登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_delivery_date : 納品日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_delivery_date : 納品日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_acceptance_date : 検収日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_acceptance_date : 検収日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>delivery_no : 納品No.</p>\n</li>\n<li>\n<p>delivery_status : 納品ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '納品一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_delivery_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_delivery_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_acceptance_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_acceptance_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        delivery_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['D-2024-0001'] }))),
        delivery_status: v.optional(
          v.pipe(
            v.picklist(['not_delivered', 'delivered']),
            v.metadata({ examples: ['not_delivered'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ deliveries: v.array(DeliveryDigestSchema), meta: PaginationMetaSchema }),
    ),
  postDeliveries: oc
    .route({
      method: 'POST',
      path: '/deliveries',
      tags: ['deliveries'],
      summary: '納品登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい納品を登録します。\n受注に紐づく納品、または独立した納品を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>delivery_date : 納品日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求作成方法</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>sales_order_id : 受注ID（受注に紐づける場合）</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 納品タイトル</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>acceptance_date : 検収日</p>\n</li>\n<li>\n<p>delivery_note : 納品書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>delivery_template_id : 納品書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>subject : 納品書件名</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報 ※Web画面とは異なり、顧客マスタからの自動補完は行われません。指定しない場合は全ての項目がnullとして登録されます。</p>\n</li>\n<li>\n<p>bills_on : 請求予定日</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on : 入金予定日</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '納品登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({
            sales_order_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('受注ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          }),
          v.check((input) =>
            [
              'delivery_date',
              'customer_id',
              'billing_partner_id',
              'billing_creating_method_type',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        DeliveryRequestBaseSchema,
      ]),
    )
    .output(DeliveryMinimalResponseSchema),
  getDeliveriesId: oc
    .route({
      method: 'GET',
      path: '/deliveries/{id}',
      tags: ['deliveries'],
      summary: '納品詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの納品の詳細情報を取得します。\n納品の基本情報に加えて、売上・請求情報などの詳細な進捗情報も取得できます。\n</p>',
      successDescription: '納品詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(DeliveryDetailSchema),
  patchDeliveriesId: oc
    .route({
      method: 'PATCH',
      path: '/deliveries/{id}',
      tags: ['deliveries'],
      summary: '納品更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの納品を更新します。\n納品の基本情報、請求・入金情報などを部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>branch_no : 枝番</p>\n</li>\n<li>\n<p>internal_subject : 納品タイトル</p>\n</li>\n<li>\n<p>delivery_date : 納品日</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>acceptance_date : 検収日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>delivery_note : 納品書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>delivery_template_id : 納品書テンプレートID</p>\n</li>\n<li>\n<p>subject : 納品書件名</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報（指定した場合、既存の宛先情報は全て削除され、新しい宛先情報に置き換えられます）</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求作成方法</p>\n</li>\n<li>\n<p>bills_on : 請求予定日</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on : 入金予定日</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<p>※recipient_addressを指定した場合、リクエストに含まれない項目はnullとして扱われます。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>納品を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n</ul>\n<h3>納品書への反映について</h3>\n<p>発行済みの納品書がある場合、納品情報を更新しても納品書の内容には自動で反映されません。納品書の内容を更新するには、再発行が必要です。</p>',
      successDescription: '納品更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(DeliveryMinimalResponseSchema),
  postDeliveriesIdCancellation: oc
    .route({
      method: 'POST',
      path: '/deliveries/{id}/cancellation',
      tags: ['deliveries'],
      summary: '納品取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの納品を取り消します。\n</p>',
      successDescription: '納品取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(DeliveryMinimalResponseSchema),
  putDeliveriesIdDeliveryStatus: oc
    .route({
      method: 'PUT',
      path: '/deliveries/{id}/delivery_status',
      tags: ['deliveries'],
      summary: '納品ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの納品の納品ステータスを変更します。</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>status : 納品ステータス (未納品: not_delivered, 納品済: delivered)</p>\n</li>\n</ul>',
      successDescription: '納品更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(DeliveryMinimalResponseSchema),
  putDeliveriesIdAcceptanceStatus: oc
    .route({
      method: 'PUT',
      path: '/deliveries/{id}/acceptance_status',
      tags: ['deliveries'],
      summary: '検収ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの納品の検収ステータスを変更します。</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>status : 検収ステータス (未検収: not_accepted, 検収済: accepted)</p>\n</li>\n</ul>',
      successDescription: '納品更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(DeliveryMinimalResponseSchema),
  getSales: oc
    .route({
      method: 'GET',
      path: '/sales',
      tags: ['sales'],
      summary: '売上一覧',
      description:
        '<h2 id="">概要</h2>\n<p>売上の一覧を取得します。\n登録されている売上情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する売上のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_registered_date : 売上登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 売上登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 売上更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 売上更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_revenue_recognition_date : 売上日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_revenue_recognition_date : 売上日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>sales_no : 売上No.</p>\n</li>\n<li>\n<p>billing_status : 請求書送付ステータス</p>\n</li>\n<li>\n<p>collection_status : 決済ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '売上一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        start_revenue_recognition_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_revenue_recognition_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        sales_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['S-2024-0001'] }))),
        billing_status: v.optional(
          v.pipe(
            v.picklist(['not_billed', 'billed', 'none']),
            v.metadata({ examples: ['not_billed'] }),
          ),
        ),
        collection_status: v.optional(
          v.pipe(
            v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
            v.metadata({ examples: ['not_settled'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.strictObject({ sales: v.array(SaleDigestSchema), meta: PaginationMetaSchema })),
  postSales: oc
    .route({
      method: 'POST',
      path: '/sales',
      tags: ['sales'],
      summary: '売上登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい売上を登録します。\n受注や納品に紐づく売上、または独立した売上を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>revenue_recognition_date : 売上日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求の管理</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>sales_order_id : 受注ID（受注に紐づける場合）</p>\n</li>\n<li>\n<p>delivery_id : 納品ID（納品に紐づける場合）</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>subject : 売上タイトル</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>bills_on : 請求日 ※billing_creating_method_typeがautomaticallyの場合は必須</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on : 入金期日 ※billing_creating_method_typeがautomaticallyの場合は必須</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '売上登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({
            sales_order_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('受注ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            delivery_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('納品ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            billing_creating_method_type: BillingCreatingMethodTypeSchema,
          }),
          v.check((input) =>
            [
              'revenue_recognition_date',
              'customer_id',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        SaleRequestBaseSchema,
      ]),
    )
    .output(SaleMinimalResponseSchema),
  getSalesId: oc
    .route({
      method: 'GET',
      path: '/sales/{id}',
      tags: ['sales'],
      summary: '売上詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの売上の詳細情報を取得します。\n売上の基本情報に加えて、請求・入金情報などの詳細な進捗情報も取得できます。\n</p>',
      successDescription: '売上詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SaleDetailSchema),
  patchSalesId: oc
    .route({
      method: 'PATCH',
      path: '/sales/{id}',
      tags: ['sales'],
      summary: '売上更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの売上を更新します。\n売上の基本情報、請求・入金情報などを部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>subject : 売上タイトル</p>\n</li>\n<li>\n<p>revenue_recognition_date : 売上日</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>bills_on : 請求日</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>collects_on : 入金期日</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>売上を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n<li><p>明細取引タイプが変更された場合：freee販売の「明細取引タイプ」で変更可能な"税区分"、"軽減税率"の設定値</p></li>\n</ul>\n<h3>請求書への反映について</h3>\n<p>発行済みの請求書がある場合、売上情報を更新すると請求データは更新されますが、請求書の内容には自動で反映されません。請求書の内容を更新するには、再発行が必要です。</p>',
      successDescription: '売上更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(SaleMinimalResponseSchema),
  postSalesIdCancellation: oc
    .route({
      method: 'POST',
      path: '/sales/{id}/cancellation',
      tags: ['sales'],
      summary: '売上取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの売上を取り消します。\n</p>',
      successDescription: '売上取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SaleMinimalResponseSchema),
  putSalesIdCollectionStatus: oc
    .route({
      method: 'PUT',
      path: '/sales/{id}/collection_status',
      tags: ['sales'],
      summary: '決済ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの売上の決済ステータスを変更します。</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>collection_status : 決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<p>freee会計と連携している売上の決済ステータスはfreee会計の決済状況が反映されるため、本APIでは変更できません。該当データを変更しようとした場合はエラーになります。</p>',
      successDescription: '売上更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(SaleMinimalResponseSchema),
  getPeriodicSales: oc
    .route({
      method: 'GET',
      path: '/periodic_sales',
      tags: ['periodic_sales'],
      summary: '定期売上一覧',
      description:
        '<h2 id="">概要</h2>\n<p>定期売上の一覧を取得します。\n登録されている定期売上情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する定期売上のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n<li>\n<p>start_recurrence_period : 繰り返し期間(絞り込み開始)</p>\n</li>\n<li>\n<p>end_recurrence_period : 繰り返し期間(絞り込み終了)</p>\n</li>\n<li>\n<p>start_recorded_count : 計上済み回数(絞り込み下限)</p>\n</li>\n<li>\n<p>end_recorded_count : 計上済み回数(絞り込み上限)</p>\n</li>\n<li>\n<p>start_total_schedule_count : 売上予定の総回数(絞り込み下限)</p>\n</li>\n<li>\n<p>end_total_schedule_count : 売上予定の総回数(絞り込み上限)</p>\n</li>\n<li>\n<p>start_next_sales_on : 次回売上予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_next_sales_on : 次回売上予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_revenue_recognition_date : 最終計上日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_revenue_recognition_date : 最終計上日(絞り込み終了)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>reporting_section_ids : 担当部門ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>periodic_sales_no : 定期売上No.で絞込</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '定期売上一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        start_recurrence_period: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_recurrence_period: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        start_recorded_count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                examples: [0],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        end_recorded_count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                examples: [12],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        start_total_schedule_count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                examples: [0],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        end_total_schedule_count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                examples: [12],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        start_next_sales_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_next_sales_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        start_last_revenue_recognition_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        end_last_revenue_recognition_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31'] }),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'reporting_section_ids[]': v.optional(ReportingSectionIdsSchema),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        periodic_sales_no: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['PS-2024-0001'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        periodic_sales: v.array(PeriodicSaleDigestSchema),
        meta: PaginationMetaSchema,
      }),
    ),
  postPeriodicSales: oc
    .route({
      method: 'POST',
      path: '/periodic_sales',
      tags: ['periodic_sales'],
      summary: '定期売上登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい定期売上を登録します。\n登録した定期売上の繰り返しルールに従って売上予定が作成されます。\n前受金を取り崩す定期売上を登録する場合は、本APIではなく「前受金取崩（定期売上登録）」API（<code>POST /advance_receipts/{id}/periodic_reduction</code>）を使用してください。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>recurrence_rule : 繰り返しルール</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求の管理</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>subject : 定期売上タイトル</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>bills_on_rule : 請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on_rule : 入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>',
      successStatus: 201,
      successDescription: '定期売上登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'customer_id',
              'recurrence_rule',
              'billing_partner_id',
              'billing_creating_method_type',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        PeriodicSaleRequestBaseSchema,
      ]),
    )
    .output(PeriodicSaleMinimalResponseSchema),
  getPeriodicSalesId: oc
    .route({
      method: 'GET',
      path: '/periodic_sales/{id}',
      tags: ['periodic_sales'],
      summary: '定期売上詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの定期売上の詳細情報を取得します。</p>',
      successDescription: '定期売上詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.intersect([
        PeriodicSaleDigestSchema,
        v.object({
          total_amount_set: AmountSetSchema,
          each_amount_set: v.pipe(AmountSetSchema, v.description('定期売上額（単体）')),
          each_amount_set_rates: v.pipe(
            v.array(AmountSetRateSchema),
            v.description('定期売上単体の税率'),
          ),
          customer_order_no: v.pipe(
            v.nullable(v.string()),
            v.description('顧客注文No.'),
            v.metadata({ examples: ['PO-2025-001'] }),
          ),
          recurrence_rule: RecurrenceRuleSchema,
          next_sales_on: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('次回売上予定日'),
            v.metadata({ examples: ['2025-05-31'] }),
          ),
          lines: v.pipe(v.array(PeriodicSaleLineDetailSchema), v.description('定期売上明細リスト')),
          billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
          bills_on_rule: v.nullable(ScheduledDateRuleSchema),
          invoice_template_name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('請求書テンプレート名称'),
              v.metadata({ examples: ['デフォルトテンプレート'] }),
            ),
          ),
          invoice_subject: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('請求書件名'),
              v.metadata({ examples: ['月額保守費用'] }),
            ),
          ),
          collects_on_rule: v.nullable(ScheduledDateRuleSchema),
          collection_method_type: CollectionMethodTypeWithNoneSchema,
        }),
      ]),
    ),
  patchPeriodicSalesId: oc
    .route({
      method: 'PATCH',
      path: '/periodic_sales/{id}',
      tags: ['periodic_sales'],
      summary: '定期売上更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの定期売上を更新します。\n定期売上の基本情報や繰り返しルール、請求・入金情報などを部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>subject : 定期売上タイトル</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>recurrence_rule : 繰り返しルール</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求の管理</p>\n</li>\n<li>\n<p>bills_on_rule : 請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on_rule : 入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>定期売上を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n<li><p>明細取引タイプが変更された場合：freee販売の「明細取引タイプ」で変更可能な"税区分"、"軽減税率"の設定値</p></li>\n</ul>\n<h3>売上予定への反映について</h3>\n<p>定期売上を更新しても請求は作成されません。繰り返しルールに従って作成される売上予定に更新内容が反映されます。</p>\n<p>個別に内容を変更した売上予定がある場合でも、定期売上の更新内容が反映されます。</p>',
      successDescription: '定期売上更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(PeriodicSaleMinimalResponseSchema),
  getPeriodicSalesIdSalesEntries: oc
    .route({
      method: 'GET',
      path: '/periodic_sales/{id}/sales_entries',
      tags: ['periodic_sales'],
      summary: '売上計上状況取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定された定期売上に含まれる各回の売上予定について、計上済みか未計上かの状況を一覧で取得します。\n各行は1回分の売上予定に対応し、<code>status</code>が計上済み(actual)か未計上(scheduled)かを示します。\nlimit/offsetによるページネーションに対応しています。\n</p>',
      successDescription: '売上計上状況一覧のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ sales_entries: v.array(SalesEntrySchema), meta: PaginationMetaSchema }),
    ),
  postPeriodicSalesIdCancellation: oc
    .route({
      method: 'POST',
      path: '/periodic_sales/{id}/cancellation',
      tags: ['periodic_sales'],
      summary: '定期売上取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの定期売上を取り消します。\n</p>',
      successDescription: '定期売上取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(PeriodicSaleMinimalResponseSchema),
  getSalesSchedules: oc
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
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        periodic_sales_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(26)),
            v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        start_scheduled_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_scheduled_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        start_bills_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_bills_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        start_collects_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_collects_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'reporting_section_ids[]': v.optional(ReportingSectionIdsSchema),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        sales_schedules: v.pipe(v.array(SalesScheduleDigestSchema), v.description('売上予定一覧')),
        meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
      }),
    ),
  getSalesSchedulesId: oc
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SalesScheduleDetailSchema),
  deleteSalesSchedulesId: oc
    .route({
      method: 'DELETE',
      path: '/sales_schedules/{id}',
      tags: ['sales_schedules'],
      summary: '売上予定削除',
      description: '指定されたIDの売上予定を削除します。',
      successDescription: '売上予定削除のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SalesScheduleMinimalResponseSchema),
  patchSalesSchedulesId: oc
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(SalesScheduleMinimalResponseSchema),
  postSalesSchedulesIdActualization: oc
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(SalesScheduleActualizationResultSchema),
  getOtherCosts: oc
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
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_amount_excluding_tax: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              maximum: 999999999999,
              minimum: -999999999999,
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
          ),
        ),
        end_amount_excluding_tax: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              maximum: 999999999999,
              minimum: -999999999999,
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        other_cost_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['OC-2024-0001'] }))),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_incurred_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_incurred_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({ other_costs: v.array(OtherCostDetailSchema), meta: PaginationMetaSchema }),
    ),
  postOtherCosts: oc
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
      v.intersect([
        WithCompanyIdSchema,
        v.strictObject({
          business_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('案件ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
          amount_excluding_tax: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
            v.description('税抜金額'),
            v.metadata({ examples: [10000] }),
          ),
          incurred_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('発生日'),
            v.metadata({ examples: ['2025-04-01'] }),
          ),
          memo: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('メモ'),
              v.metadata({ examples: ['その他原価メモ'] }),
            ),
          ),
        }),
      ]),
    )
    .output(OtherCostMinimalResponseSchema),
  getOtherCostsId: oc
    .route({
      method: 'GET',
      path: '/other_costs/{id}',
      tags: ['other_costs'],
      summary: 'その他原価詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価の詳細情報を取得します。\n</p>',
      successDescription: 'その他原価詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(OtherCostDetailSchema),
  patchOtherCostsId: oc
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(OtherCostMinimalResponseSchema),
  postOtherCostsIdRestoration: oc
    .route({
      method: 'POST',
      path: '/other_costs/{id}/restoration',
      tags: ['other_costs'],
      summary: 'その他原価復元',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの取消済みその他原価を復元します。\n</p>',
      successDescription: 'その他原価復元のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(OtherCostMinimalResponseSchema),
  postOtherCostsIdCancellation: oc
    .route({
      method: 'POST',
      path: '/other_costs/{id}/cancellation',
      tags: ['other_costs'],
      summary: 'その他原価取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を取り消します。\n</p>',
      successDescription: 'その他原価取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(OtherCostMinimalResponseSchema),
  getProcurements: oc
    .route({
      method: 'GET',
      path: '/procurements',
      tags: ['procurements'],
      summary: '仕入一覧',
      description:
        '<h2 id="">概要</h2>\n<p>仕入の一覧を取得します。\n登録されている仕入情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する仕入のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_registered_date : 仕入登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 仕入登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 仕入更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 仕入更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_procurement_date : 仕入日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_procurement_date : 仕入日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>supplier_ids : 仕入先の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可) ※複数の案件が紐づく仕入は本パラメータでヒットしません</p>\n</li>\n<li>\n<p>procurement_no : 仕入No.</p>\n</li>\n<li>\n<p>payment_status : 決済ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>\n<h2 id="_3">注意点</h2>\n<h3>business_ids による絞り込みについて</h3>\n<p>仕入は明細単位で複数の案件と紐付けることができます。複数の案件が紐づく仕入は本パラメータでは検索ヒットしません。</p>',
      successDescription: '仕入一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_procurement_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_procurement_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'supplier_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        procurement_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PR-2024-0001'] }))),
        payment_status: v.optional(
          v.pipe(
            v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
            v.metadata({ examples: ['not_settled'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        procurements: v.array(ProcurementDigestSchema),
        meta: PaginationMetaSchema,
      }),
    ),
  postProcurements: oc
    .route({
      method: 'POST',
      path: '/procurements',
      tags: ['procurements'],
      summary: '仕入登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい仕入を登録します。\n仕入先への仕入情報を登録し、支払管理や会計連携に利用できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>procurement_date : 仕入日</p>\n</li>\n<li>\n<p>supplier_id : 仕入先の取引先ID</p>\n</li>\n<li>\n<p>payments_on : 支払期日</p>\n</li>\n<li>\n<p>payment_method_type : 支払方法</p>\n</li>\n<li>\n<p>payment_partner_id : 支払先の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>is_qualified_invoice_issuer : 適格請求書発行事業者該当フラグ</p>\n</li>\n<li>\n<p>internal_subject : 仕入タイトル</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>\n<h2 id="_4">注意点</h2>\n<h3>適格請求書発行事業者該当フラグ(is_qualified_invoice_issuer)について</h3>\n<p>本フラグの登録時の挙動は、freee会計の「税区分の設定 &gt; インボイス制度関連 &gt; 買い手側対応機能」の設定状況によって変わります。リクエストでの指定値がそのまま登録されるとは限りません。</p>\n<p>登録された値は、免税事業者からの仕入れに係る経過措置に対応した税区分を利用するかどうかの判定に使われます。</p>\n<ul>\n<li><p>買い手側対応機能を「使用しない」に設定している場合、経過措置の判定を行わないため、リクエストでの指定値は無視され、常に true が登録されます。</p></li>\n<li>\n<p>買い手側対応機能を「使用する」に設定している場合は、以下の通りです。</p>\n<ul>\n<li><p>リクエストで値を指定した場合は、その値が登録されます。</p></li>\n<li>\n<p>値を指定しなかった場合（null を指定した場合、または項目自体を省略した場合）は、「適格チェックボックスと税区分」の設定に従って値が決まります。</p>\n<ul>\n<li><p>「取引先情報と連携」が「連携する」になっている場合は、仕入先に指定した取引先に設定されている値が登録されます。</p></li>\n<li><p>それ以外の場合は、同設定のデフォルト値が登録されます。</p></li>\n</ul>\n</li>\n</ul>\n</li>\n</ul>\n<h3>案件・発注の複数紐付けについて</h3>\n<p>仕入は明細(lines)単位で案件(business_id)・発注(purchase_order_id)を紐付けることができます。レスポンスのヘッダーレベルの business / purchase_order_id は明細に紐づくものが単一の場合のみ値が設定され、複数紐づく場合は null になります。</p>',
      successStatus: 201,
      successDescription: '仕入登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'procurement_date',
              'supplier_id',
              'payments_on',
              'payment_method_type',
              'payment_partner_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        ProcurementRequestBaseSchema,
      ]),
    )
    .output(ProcurementMinimalResponseSchema),
  getProcurementsId: oc
    .route({
      method: 'GET',
      path: '/procurements/{id}',
      tags: ['procurements'],
      summary: '仕入詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの仕入の詳細情報を取得します。\n仕入の基本情報に加えて、明細情報や各種ステータスなどの詳細な情報も取得できます。\n</p>',
      successDescription: '仕入詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ProcurementDetailSchema),
  patchProcurementsId: oc
    .route({
      method: 'PATCH',
      path: '/procurements/{id}',
      tags: ['procurements'],
      summary: '仕入更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの仕入を更新します。\n仕入の基本情報を部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>internal_subject : 仕入タイトル</p>\n</li>\n<li>\n<p>procurement_date : 仕入日</p>\n</li>\n<li>\n<p>supplier_id : 仕入先の取引先ID</p>\n</li>\n<li>\n<p>is_qualified_invoice_issuer : 適格請求書発行事業者該当フラグ</p>\n</li>\n<li>\n<p>payments_on : 支払期日</p>\n</li>\n<li>\n<p>payment_method_type : 支払方法</p>\n</li>\n<li>\n<p>payment_partner_id : 支払先の取引先ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行のpurchase_order_id（発注ID）について</h3>\n<p>linesを指定して明細を更新する場合、各明細行でpurchase_order_idを省略する、またはnullを指定すると発注との紐づけが解除されます。既存の発注との紐づけを維持したい場合は、必ずpurchase_order_idを指定してください。</p>\n<h3>適格請求書発行事業者該当フラグ(is_qualified_invoice_issuer)について</h3>\n<p>本フラグの登録時の挙動は、freee会計の「税区分の設定 &gt; インボイス制度関連 &gt; 買い手側対応機能」の設定状況によって変わります。リクエストでの指定値がそのまま登録されるとは限りません。</p>\n<p>登録された値は、免税事業者からの仕入れに係る経過措置に対応した税区分を利用するかどうかの判定に使われます。</p>\n<ul>\n<li><p>買い手側対応機能を「使用しない」に設定している場合、経過措置の判定を行わないため、リクエストでの指定値は無視され、常に true が登録されます。</p></li>\n<li>\n<p>買い手側対応機能を「使用する」に設定している場合は、以下の通りです。</p>\n<ul>\n<li><p>リクエストで値を指定した場合は、その値が登録されます。</p></li>\n<li>\n<p>値を指定しなかった場合（null を指定した場合、または項目自体を省略した場合）は、「適格チェックボックスと税区分」の設定に従って値が決まります。</p>\n<ul>\n<li><p>「取引先情報と連携」が「連携する」になっている場合は、仕入先に指定した取引先に設定されている値が登録されます。</p></li>\n<li><p>それ以外の場合は、同設定のデフォルト値が登録されます。</p></li>\n</ul>\n</li>\n</ul>\n</li>\n</ul>',
      successDescription: '仕入更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(ProcurementMinimalResponseSchema),
  postProcurementsIdCancellation: oc
    .route({
      method: 'POST',
      path: '/procurements/{id}/cancellation',
      tags: ['procurements'],
      summary: '仕入取消',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの仕入を取り消します。</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n</ul>',
      successDescription: '仕入取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ProcurementMinimalResponseSchema),
  putProcurementsIdPaymentStatus: oc
    .route({
      method: 'PUT',
      path: '/procurements/{id}/payment_status',
      tags: ['procurements'],
      summary: '決済ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの仕入の決済ステータスを変更します。</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>payment_status : 決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<p>freee会計と連携している仕入の決済ステータスはfreee会計の決済状況が反映されるため、本APIでは変更できません。該当データを変更しようとした場合はエラーになります。</p>',
      successDescription: '仕入更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(ProcurementMinimalResponseSchema),
  getAdvanceReceipts: oc
    .route({
      method: 'GET',
      path: '/advance_receipts',
      tags: ['advance_receipts'],
      summary: '前受金一覧',
      description:
        '<h2 id="">概要</h2>\n<p>前受金の一覧を取得します。\n登録されている前受金情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する前受金のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>advance_receipt_no : 前受金No.</p>\n</li>\n<li>\n<p>start_advance_receipt_date : 前受金発生日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_advance_receipt_date : 前受金発生日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_registered_date : 前受金登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 前受金登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 前受金更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 前受金更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>billing_status : 請求書送付ステータス</p>\n</li>\n<li>\n<p>collection_status : 決済ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      successDescription: '前受金一覧のレスポンス',
    })
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        advance_receipt_no: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: ['AR211212-00001'] }),
          ),
        ),
        start_advance_receipt_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_advance_receipt_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        billing_status: v.optional(
          v.pipe(
            v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
            v.metadata({ examples: ['not_billed'] }),
          ),
        ),
        collection_status: v.optional(
          v.pipe(
            v.picklist(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none']),
            v.metadata({ examples: ['not_settled'] }),
          ),
        ),
        canceled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        advance_receipts: v.pipe(v.array(AdvanceReceiptDigestSchema), v.description('前受金一覧')),
        meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
      }),
    ),
  postAdvanceReceipts: oc
    .route({
      method: 'POST',
      path: '/advance_receipts',
      tags: ['advance_receipts'],
      summary: '前受金登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい前受金を登録します。\n顧客から受け取った前受金情報を登録し、請求・入金管理に利用できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>account_item_id : 勘定科目ID</p>\n</li>\n<li>\n<p>advance_receipt_date : 前受金発生日</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>bills_on : 請求日</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>collects_on : 入金期日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>sales_order_id : 受注ID（受注に紐づける場合）</p>\n</li>\n<li>\n<p>accounting_reporting_section_id : 会計計上部門ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>internal_subject : 前受金タイトル</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>item_tag_id : 会計品目タグID</p>\n</li>\n<li>\n<p>memo_tags : メモタグID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>segment_tag_1_id : セグメント1のID</p>\n</li>\n<li>\n<p>segment_tag_2_id : セグメント2のID</p>\n</li>\n<li>\n<p>segment_tag_3_id : セグメント3のID</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<h3>案件の必須化について</h3>\n<p>前受金は案件(business_id)に紐づけて登録する必要があります。案件IDの指定は必須です。</p>\n<h3>請求の自動作成について</h3>\n<p>前受金を登録すると、請求情報が自動で作成されます。売上のように請求の管理方式を指定することはできません。</p>',
      successStatus: 201,
      successDescription: '前受金登録のレスポンス',
    })
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'account_item_id',
              'advance_receipt_date',
              'billing_partner_id',
              'bills_on',
              'business_id',
              'collecting_partner_id',
              'collection_method_type',
              'collects_on',
              'customer_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        AdvanceReceiptRequestBaseSchema,
      ]),
    )
    .output(AdvanceReceiptMinimalResponseSchema),
  getAdvanceReceiptsId: oc
    .route({
      method: 'GET',
      path: '/advance_receipts/{id}',
      tags: ['advance_receipts'],
      summary: '前受金詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金の詳細情報を取得します。\n前受金の基本情報に加えて、明細、勘定科目、品目タグ、メモタグ、セグメントタグなどの詳細情報も取得できます。\n</p>',
      successDescription: '前受金詳細取得のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(AdvanceReceiptDetailSchema),
  patchAdvanceReceiptsId: oc
    .route({
      method: 'PATCH',
      path: '/advance_receipts/{id}',
      tags: ['advance_receipts'],
      summary: '前受金更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を更新します。\n前受金の基本情報を部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>account_item_id : 勘定科目ID</p>\n</li>\n<li>\n<p>advance_receipt_date : 前受金発生日</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n<li>\n<p>accounting_reporting_section_id : 会計計上部門ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>internal_subject : 前受金タイトル</p>\n</li>\n<li>\n<p>item_tag_id : 会計品目タグID</p>\n</li>\n<li>\n<p>memo_tags : メモタグID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>segment_tag_1_id : セグメント1のID</p>\n</li>\n<li>\n<p>segment_tag_2_id : セグメント2のID</p>\n</li>\n<li>\n<p>segment_tag_3_id : セグメント3のID</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>前受金を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n<li><p>明細取引タイプが変更された場合：freee販売の「明細取引タイプ」で変更可能な"税区分"、"軽減税率"の設定値</p></li>\n</ul>\n<h3>請求書への反映について</h3>\n<p>発行済みの請求書がある場合、前受金情報を更新すると請求データは更新されますが、請求書の内容には自動で反映されません。請求書の内容を更新するには、再発行が必要です。</p>',
      successDescription: '前受金更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema),
  postAdvanceReceiptsIdCancellation: oc
    .route({
      method: 'POST',
      path: '/advance_receipts/{id}/cancellation',
      tags: ['advance_receipts'],
      summary: '前受金取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を取り消します。</p>',
      successDescription: '前受金取消のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema),
  postAdvanceReceiptsIdReduction: oc
    .route({
      method: 'POST',
      path: '/advance_receipts/{id}/reduction',
      tags: ['advance_receipts'],
      summary: '前受金取崩（売上登録）',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を取り崩して売上を登録します。</p>',
      successStatus: 201,
      successDescription: '前受金取崩のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(AdvanceReceiptReductionResultSchema),
  postAdvanceReceiptsIdPeriodicReduction: oc
    .route({
      method: 'POST',
      path: '/advance_receipts/{id}/periodic_reduction',
      tags: ['advance_receipts'],
      summary: '前受金取崩（定期売上登録）',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を取り崩す定期売上を登録します。繰り返しルールに従って売上予定が作成されます。</p>',
      successDescription: '前受金取崩（定期売上登録）のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(AdvanceReceiptPeriodicReductionResultSchema),
  putAdvanceReceiptsIdCollectionStatus: oc
    .route({
      method: 'PUT',
      path: '/advance_receipts/{id}/collection_status',
      tags: ['advance_receipts'],
      summary: '決済ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金の決済ステータスを変更します。</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>collection_status : 決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<p>freee会計と連携している前受金の決済ステータスはfreee会計の決済状況が反映されるため、本APIでは変更できません。該当データを変更しようとした場合はエラーになります。</p>',
      successDescription: '前受金更新のレスポンス',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema),
}
