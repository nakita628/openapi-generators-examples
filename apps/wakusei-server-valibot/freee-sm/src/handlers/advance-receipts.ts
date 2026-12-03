import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdvanceReceiptDetailSchema,
  AdvanceReceiptDigestSchema,
  AdvanceReceiptMinimalResponseSchema,
  AdvanceReceiptPeriodicReductionResultSchema,
  AdvanceReceiptReductionResultSchema,
  AdvanceReceiptRequestBaseSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../components'

export const getAdvanceReceipts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdvanceReceipts = os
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
  .output(AdvanceReceiptMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdvanceReceiptsId = os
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
  .output(AdvanceReceiptDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdvanceReceiptsId = os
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
  .output(AdvanceReceiptMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdvanceReceiptsIdCancellation = os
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
  .output(AdvanceReceiptMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdvanceReceiptsIdReduction = os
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
  .output(AdvanceReceiptReductionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdvanceReceiptsIdPeriodicReduction = os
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
  .output(AdvanceReceiptPeriodicReductionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdvanceReceiptsIdCollectionStatus = os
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
  .output(AdvanceReceiptMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
