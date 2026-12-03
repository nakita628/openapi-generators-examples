import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  QuotationDetailSchema,
  QuotationListItemSchema,
  QuotationMinimalResponseSchema,
  QuotationRequestBaseSchema,
  QuotationStatusChangeRequestSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const quotationsRouter = t.router({
  getQuotations: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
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
        start_quotation_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_quotation_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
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
        'customer_ids[]': z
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
        quotation_no: z
          .string()
          .meta({ examples: ['Q-2024-0001'] })
          .exactOptional(),
        start_gross_profit_amount_excluding_tax: z
          .number()
          .min(-999999999999)
          .max(999999999999)
          .meta({ examples: [10000] })
          .exactOptional(),
        end_gross_profit_amount_excluding_tax: z
          .number()
          .min(-999999999999)
          .max(999999999999)
          .meta({ examples: [500000] })
          .exactOptional(),
        start_gross_profit_rate: z
          .number()
          .min(-99999.999)
          .max(99999.999)
          .meta({ examples: [10] })
          .exactOptional(),
        end_gross_profit_rate: z
          .number()
          .min(-99999.999)
          .max(99999.999)
          .meta({ examples: [50] })
          .exactOptional(),
        quotation_status: z
          .enum(['unanswered', 'order_received', 'order_lost'])
          .meta({ examples: ['unanswered'] })
          .exactOptional(),
        billing_status: z
          .enum(['not_billed', 'partially_billed', 'billed', 'none'])
          .meta({ examples: ['not_billed'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({ quotations: z.array(QuotationListItemSchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotations: t.procedure
    .input(
      z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        QuotationRequestBaseSchema,
      ),
    )
    .output(QuotationMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotationsId: t.procedure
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
    .output(QuotationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchQuotationsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          z.intersection(WithCompanyIdSchema, QuotationRequestBaseSchema),
          z.strictObject({
            branch_no: z
              .int32()
              .nullable()
              .meta({ description: '枝番', examples: [1] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(QuotationMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotationsIdQuotationStatus: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: QuotationStatusChangeRequestSchema,
      }),
    )
    .output(QuotationMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotationsIdCancellation: t.procedure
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
    .output(QuotationMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
