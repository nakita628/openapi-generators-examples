import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BusinessPhase2Schema,
  CustomFieldDefinitionSchema,
  DealLineTypeSchema,
  Employee2Schema,
  MasterItemSchema,
  MasterMemberSchema,
  SalesProgression2Schema,
} from '../components'

export const getMasterBusinessPhases = os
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
  .output(v.strictObject({ business_phases: v.array(BusinessPhase2Schema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterSalesProgressions = os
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
  .output(v.strictObject({ sales_progressions: v.array(SalesProgression2Schema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterItems = os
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
  .output(v.strictObject({ items: v.array(MasterItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDealLineTypes = os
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
  .output(v.strictObject({ deal_line_types: v.array(DealLineTypeSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterEmployees = os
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
  .output(v.strictObject({ employees: v.array(Employee2Schema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterMembers = os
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
  .output(v.strictObject({ members: v.array(MasterMemberSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterCustomFieldsBusinessDefinitions = os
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
  .output(v.strictObject({ custom_field_definitions: v.array(CustomFieldDefinitionSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
