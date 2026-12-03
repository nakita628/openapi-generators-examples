import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BusinessDetailSchema,
  BusinessDigestSchema,
  BusinessMinimalResponseSchema,
  BusinessRequestBaseSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../components'

export const getBusinesses = os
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
  .output(v.strictObject({ businesses: v.array(BusinessDigestSchema), meta: PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinesses = os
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
  .output(BusinessMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesId = os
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
  .output(BusinessDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesId = os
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
  .output(BusinessMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesIdCancellation = os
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
  .output(BusinessMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesIdClose = os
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
  .output(BusinessMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesIdReopen = os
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
  .output(BusinessMinimalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
