import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmountSetRateSchema,
  AmountSetSchema,
  BillingCreatingMethodTypeWithNoneSchema,
  CollectionMethodTypeWithNoneSchema,
  PaginationMetaSchema,
  PeriodicSaleDigestSchema,
  PeriodicSaleLineDetailSchema,
  PeriodicSaleMinimalResponseSchema,
  PeriodicSaleRequestBaseSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdsSchema,
  SalesEntrySchema,
  ScheduledDateRuleSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const periodicSalesRouter = t.router({
  getPeriodicSales: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        canceled: z.boolean().default(false).exactOptional(),
        start_recurrence_period: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_recurrence_period: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
          .exactOptional(),
        start_recorded_count: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
        end_recorded_count: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ examples: [12] })
          .exactOptional(),
        start_total_schedule_count: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
        end_total_schedule_count: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ examples: [12] })
          .exactOptional(),
        start_next_sales_on: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_next_sales_on: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
          .exactOptional(),
        start_last_revenue_recognition_date: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_last_revenue_recognition_date: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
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
        'reporting_section_ids[]': ReportingSectionIdsSchema.exactOptional(),
        'business_ids[]': z
          .array(
            z
              .string()
              .length(26)
              .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          )
          .exactOptional(),
        periodic_sales_no: z
          .string()
          .meta({ examples: ['PS-2024-0001'] })
          .exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        periodic_sales: z.array(PeriodicSaleDigestSchema),
        meta: PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeriodicSales: t.procedure
    .input(
      z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              [
                'customer_id',
                'recurrence_rule',
                'billing_partner_id',
                'billing_creating_method_type',
                'collecting_partner_id',
                'collection_method_type',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        PeriodicSaleRequestBaseSchema,
      ),
    )
    .output(PeriodicSaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeriodicSalesId: t.procedure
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
    .output(
      z.intersection(
        PeriodicSaleDigestSchema,
        z.object({
          total_amount_set: AmountSetSchema,
          each_amount_set: AmountSetSchema.meta({ description: '定期売上額（単体）' }),
          each_amount_set_rates: z
            .array(AmountSetRateSchema)
            .meta({ description: '定期売上単体の税率' }),
          customer_order_no: z
            .string()
            .nullable()
            .meta({ description: '顧客注文No.', examples: ['PO-2025-001'] }),
          recurrence_rule: RecurrenceRuleSchema,
          next_sales_on: z.iso
            .date()
            .nullable()
            .meta({ description: '次回売上予定日', examples: ['2025-05-31'] }),
          lines: z.array(PeriodicSaleLineDetailSchema).meta({ description: '定期売上明細リスト' }),
          billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
          bills_on_rule: ScheduledDateRuleSchema.nullable(),
          invoice_template_name: z
            .string()
            .nullable()
            .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] })
            .exactOptional(),
          invoice_subject: z
            .string()
            .nullable()
            .meta({ description: '請求書件名', examples: ['月額保守費用'] })
            .exactOptional(),
          collects_on_rule: ScheduledDateRuleSchema.nullable(),
          collection_method_type: CollectionMethodTypeWithNoneSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPeriodicSalesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          z.intersection(WithCompanyIdSchema, PeriodicSaleRequestBaseSchema),
          z.strictObject({
            invoice_template_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ description: '請求書テンプレートID', examples: [10002] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(PeriodicSaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeriodicSalesIdSalesEntries: t.procedure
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
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({ sales_entries: z.array(SalesEntrySchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeriodicSalesIdCancellation: t.procedure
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
    .output(PeriodicSaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
