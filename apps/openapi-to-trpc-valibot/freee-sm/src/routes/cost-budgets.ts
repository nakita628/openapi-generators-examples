import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BasicCostBudgetRequestPropertiesSchema,
  CostBudgetCreateRequestDetailSchema,
  CostBudgetDetailSchema,
  CostBudgetMinimalResponseSchema,
  CostBudgetRequestBaseSchema,
  PaginationMetaSchema,
  ProcurementCostBudgetRequestPropertiesSchema,
  ReportingSectionIdsSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const costBudgetsRouter = t.router({
  getCostBudgets: t.procedure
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
        type: v.optional(
          v.pipe(
            v.picklist(['procurement', 'external_procurement', 'other_cost']),
            v.metadata({ examples: ['procurement'] }),
          ),
        ),
        start_amount_excluding_tax: v.optional(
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
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        end_amount_excluding_tax: v.optional(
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
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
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
          v.array(
            v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
        ),
        start_quantity: v.optional(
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
              v.minValue(-99999999n),
              v.maxValue(99999999n),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        end_quantity: v.optional(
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
              v.minValue(-99999999n),
              v.maxValue(99999999n),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        start_unit_price: v.optional(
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
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        end_unit_price: v.optional(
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
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
            v.metadata({ examples: [10000] }),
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
        'supplier_ids[]': v.optional(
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
        'payment_partner_ids[]': v.optional(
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
              v.metadata({ examples: [1002] }),
            ),
          ),
        ),
        'accounting_reporting_section_ids[]': v.optional(ReportingSectionIdsSchema),
        'item_tag_ids[]': v.optional(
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
              v.metadata({ examples: [2001] }),
            ),
          ),
        ),
        'segment_tag_1_ids[]': v.optional(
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
        'segment_tag_2_ids[]': v.optional(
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
        'segment_tag_3_ids[]': v.optional(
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
        'business_ids[]': v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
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
        canceled: v.optional(v.boolean(), false),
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
      v.strictObject({ cost_budgets: v.array(CostBudgetDetailSchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCostBudgets: t.procedure
    .input(v.intersect([WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema]))
    .output(CostBudgetMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCostBudgetsId: t.procedure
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
    .output(CostBudgetDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCostBudgetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        body: v.intersect([
          WithCompanyIdSchema,
          CostBudgetRequestBaseSchema,
          BasicCostBudgetRequestPropertiesSchema,
          ProcurementCostBudgetRequestPropertiesSchema,
        ]),
      }),
    )
    .output(CostBudgetMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCostBudgetsIdCancellation: t.procedure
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
    .output(CostBudgetMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
