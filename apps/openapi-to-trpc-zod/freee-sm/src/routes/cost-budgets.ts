import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        type: z
          .enum(['procurement', 'external_procurement', 'other_cost'])
          .meta({ examples: ['procurement'] })
          .exactOptional(),
        start_amount_excluding_tax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        end_amount_excluding_tax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [1000] })
          .exactOptional(),
        start_date_period: z.iso
          .date()
          .meta({ examples: ['2025-04-01'] })
          .exactOptional(),
        end_date_period: z.iso
          .date()
          .meta({ examples: ['2025-06-30'] })
          .exactOptional(),
        'master_item_ids[]': z
          .array(
            z
              .string()
              .length(26)
              .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          )
          .exactOptional(),
        start_quantity: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-99999999n).max(99999999n))
          .meta({ examples: [1] })
          .exactOptional(),
        end_quantity: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-99999999n).max(99999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        start_unit_price: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        end_unit_price: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [10000] })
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
        'supplier_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [1001] }),
          )
          .exactOptional(),
        'payment_partner_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [1002] }),
          )
          .exactOptional(),
        'accounting_reporting_section_ids[]': ReportingSectionIdsSchema.exactOptional(),
        'item_tag_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [2001] }),
          )
          .exactOptional(),
        'segment_tag_1_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [12345] }),
          )
          .exactOptional(),
        'segment_tag_2_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [12345] }),
          )
          .exactOptional(),
        'segment_tag_3_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [12345] }),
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
        cost_budget_no: z
          .string()
          .meta({ examples: ['CB-2024-0001'] })
          .exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({ cost_budgets: z.array(CostBudgetDetailSchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCostBudgets: t.procedure
    .input(z.intersection(WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema))
    .output(CostBudgetMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCostBudgetsId: t.procedure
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
    .output(CostBudgetDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCostBudgetsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          z.intersection(
            z.intersection(WithCompanyIdSchema, CostBudgetRequestBaseSchema),
            BasicCostBudgetRequestPropertiesSchema,
          ),
          ProcurementCostBudgetRequestPropertiesSchema,
        ),
      }),
    )
    .output(CostBudgetMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCostBudgetsIdCancellation: t.procedure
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
    .output(CostBudgetMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
