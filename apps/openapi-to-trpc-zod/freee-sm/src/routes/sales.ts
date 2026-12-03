import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BillingCreatingMethodTypeSchema,
  PaginationMetaSchema,
  SaleCollectionStatusChangeRequestSchema,
  SaleDetailSchema,
  SaleDigestSchema,
  SaleMinimalResponseSchema,
  SaleRequestBaseSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const salesRouter = t.router({
  getSales: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        start_registered_date: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_registered_date: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
          .exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
          .exactOptional(),
        start_revenue_recognition_date: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_revenue_recognition_date: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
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
        sales_no: z
          .string()
          .meta({ examples: ['S-2024-0001'] })
          .exactOptional(),
        billing_status: z
          .enum(['not_billed', 'billed', 'none'])
          .meta({ examples: ['not_billed'] })
          .exactOptional(),
        collection_status: z
          .enum(['not_settled', 'partially_settled', 'settled', 'none'])
          .meta({ examples: ['not_settled'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(z.strictObject({ sales: z.array(SaleDigestSchema), meta: PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSales: t.procedure
    .input(
      z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({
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
              billing_creating_method_type: BillingCreatingMethodTypeSchema,
            })
            .refine((val) =>
              [
                'revenue_recognition_date',
                'customer_id',
                'billing_partner_id',
                'collecting_partner_id',
                'collection_method_type',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        SaleRequestBaseSchema,
      ),
    )
    .output(SaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSalesId: t.procedure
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
    .output(SaleDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSalesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          z.intersection(WithCompanyIdSchema, SaleRequestBaseSchema),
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
    .output(SaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSalesIdCancellation: t.procedure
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
    .output(SaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSalesIdCollectionStatus: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: SaleCollectionStatusChangeRequestSchema,
      }),
    )
    .output(SaleMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
