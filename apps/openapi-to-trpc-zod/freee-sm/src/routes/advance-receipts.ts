import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptCollectionStatusChangeRequestSchema,
  AdvanceReceiptDetailSchema,
  AdvanceReceiptDigestSchema,
  AdvanceReceiptMinimalResponseSchema,
  AdvanceReceiptPeriodicReductionResultSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptReductionResultSchema,
  AdvanceReceiptRequestBaseSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  InternalMemoSchema,
  PaginationMetaSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const advanceReceiptsRouter = t.router({
  getAdvanceReceipts: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        advance_receipt_no: z
          .string()
          .max(100)
          .meta({ examples: ['AR211212-00001'] })
          .exactOptional(),
        start_advance_receipt_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_advance_receipt_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        start_registered_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_registered_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        'customer_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [12345] }),
          )
          .exactOptional(),
        'charge_employee_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [1001] }),
          )
          .exactOptional(),
        'charge_member_ids[]': z
          .array(
            z
              .string()
              .length(26)
              .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          )
          .exactOptional(),
        'business_ids[]': z
          .array(
            z
              .string()
              .length(26)
              .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          )
          .exactOptional(),
        billing_status: z
          .enum(['not_billed', 'partially_billed', 'billed', 'none'])
          .meta({ examples: ['not_billed'] })
          .exactOptional(),
        collection_status: z
          .enum(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'])
          .meta({ examples: ['not_settled'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        advance_receipts: z.array(AdvanceReceiptDigestSchema).meta({ description: '前受金一覧' }),
        meta: PaginationMetaSchema.meta({ description: 'ページネーション情報' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceipts: t.procedure
    .input(
      z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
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
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        AdvanceReceiptRequestBaseSchema,
      ),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvanceReceiptsId: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    )
    .output(AdvanceReceiptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdvanceReceiptsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          WithCompanyIdSchema,
          z.strictObject({
            account_item_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ description: '勘定科目ID', examples: [12345] })
              .exactOptional(),
            accounting_reporting_section_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .nullable()
              .meta({
                description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
                examples: [67890],
              })
              .exactOptional(),
            advance_receipt_date: z.iso
              .date()
              .meta({ description: '前受金発生日', examples: ['2024-01-31'] })
              .exactOptional(),
            business_id: z
              .string()
              .length(26)
              .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
              .exactOptional(),
            charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
            charge_member_id: ChargeMemberIdSchema.exactOptional(),
            customer_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ description: '顧客の取引先ID', examples: [1001] })
              .exactOptional(),
            customer_order_no: z
              .string()
              .max(100)
              .nullable()
              .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
              .exactOptional(),
            internal_memo: InternalMemoSchema.exactOptional(),
            internal_subject: z
              .string()
              .max(100)
              .nullable()
              .meta({ description: '前受金タイトル', examples: ['前受金サンプル案件'] })
              .exactOptional(),
            item_tag_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .nullable()
              .meta({ description: '会計品目タグID', examples: [2001] })
              .exactOptional(),
            lines: z
              .array(AdvanceReceiptBasicLineParamsSchema)
              .min(1)
              .max(500)
              .meta({ description: '明細リスト' })
              .exactOptional(),
            memo_tags: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(1n).max(9223372036854775808n))
                  .meta({ examples: [3001] }),
              )
              .nullable()
              .meta({ description: 'メモタグID' })
              .exactOptional(),
            reporting_section_id: ReportingSectionIdSchema.exactOptional(),
            segment_tag_1_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .nullable()
              .meta({ description: 'セグメントタグ1のID', examples: [12345] })
              .exactOptional(),
            segment_tag_2_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .nullable()
              .meta({ description: 'セグメントタグ2のID', examples: [12345] })
              .exactOptional(),
            segment_tag_3_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .nullable()
              .meta({ description: 'セグメントタグ3のID', examples: [12345] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdCancellation: t.procedure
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
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdReduction: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          WithCompanyIdSchema,
          z.strictObject({
            revenue_recognition_date: z.iso
              .date()
              .meta({ description: '売上日', examples: ['2024-01-31'] }),
            customer_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ description: '顧客の取引先ID', examples: [1001] }),
            business_id: z
              .string()
              .length(26)
              .nullable()
              .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
              .exactOptional(),
            subject: z
              .string()
              .max(100)
              .nullable()
              .meta({ description: '売上タイトル', examples: ['売上サンプル案件'] })
              .exactOptional(),
            customer_order_no: z
              .string()
              .max(100)
              .nullable()
              .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
              .exactOptional(),
            charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
            charge_member_id: ChargeMemberIdSchema.exactOptional(),
            reporting_section_id: ReportingSectionIdSchema.exactOptional(),
            internal_memo: InternalMemoSchema.exactOptional(),
            sales_order_id: z
              .string()
              .length(26)
              .nullable()
              .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
              .exactOptional(),
            delivery_id: z
              .string()
              .length(26)
              .nullable()
              .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
              .exactOptional(),
            lines: z
              .array(AdvanceReceiptReductionLineParamsSchema)
              .min(1)
              .max(500)
              .meta({ description: '明細リスト' }),
          }),
        ),
      }),
    )
    .output(AdvanceReceiptReductionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdPeriodicReduction: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          WithCompanyIdSchema,
          z.strictObject({
            customer_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ description: '顧客の取引先ID', examples: [1001] }),
            recurrence_rule: RecurrenceRuleSchema,
            business_id: z
              .string()
              .length(26)
              .nullable()
              .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
              .exactOptional(),
            subject: z
              .string()
              .max(100)
              .nullable()
              .meta({ description: '定期売上タイトル', examples: ['サンプル案件定期売上の件'] })
              .exactOptional(),
            customer_order_no: z
              .string()
              .max(100)
              .nullable()
              .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
              .exactOptional(),
            charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
            charge_member_id: ChargeMemberIdSchema.exactOptional(),
            reporting_section_id: ReportingSectionIdSchema.exactOptional(),
            internal_memo: InternalMemoSchema.exactOptional(),
            lines: z
              .array(AdvanceReceiptReductionLineParamsSchema)
              .min(1)
              .meta({ description: '明細リスト' }),
          }),
        ),
      }),
    )
    .output(AdvanceReceiptPeriodicReductionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvanceReceiptsIdCollectionStatus: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: AdvanceReceiptCollectionStatusChangeRequestSchema,
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
