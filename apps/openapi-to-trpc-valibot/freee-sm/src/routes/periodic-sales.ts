import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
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
          v.metadata({ examples: [1] }),
        ),
        canceled: v.optional(v.boolean(), false),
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
              v.number(),
              v.integer(),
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
              v.number(),
              v.integer(),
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
              v.number(),
              v.integer(),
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
              v.number(),
              v.integer(),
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
          v.array(
            v.pipe(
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
              v.metadata({ examples: [12345] }),
            ),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.array(
            v.pipe(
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
              v.metadata({ examples: [1001] }),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
        ),
        'reporting_section_ids[]': v.optional(ReportingSectionIdsSchema),
        'business_ids[]': v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
        ),
        periodic_sales_no: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['PS-2024-0001'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          20,
        ),
        offset: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          0,
        ),
      }),
    )
    .output(
      v.strictObject({
        periodic_sales: v.array(PeriodicSaleDigestSchema),
        meta: PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeriodicSales: t.procedure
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
    .output(PeriodicSaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeriodicSalesId: t.procedure
    .input(
      v.object({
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
          v.metadata({ examples: [1] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPeriodicSalesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        body: v.intersect([
          WithCompanyIdSchema,
          PeriodicSaleRequestBaseSchema,
          v.partial(
            v.strictObject({
              invoice_template_id: v.pipe(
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
                v.description('請求書テンプレートID'),
                v.metadata({ examples: [10002] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(PeriodicSaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeriodicSalesIdSalesEntries: t.procedure
    .input(
      v.object({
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
          v.metadata({ examples: [1] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          20,
        ),
        offset: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          0,
        ),
      }),
    )
    .output(
      v.strictObject({ sales_entries: v.array(SalesEntrySchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeriodicSalesIdCancellation: t.procedure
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
    .output(PeriodicSaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
