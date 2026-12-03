import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  SalesOrderDetailSchema,
  SalesOrderDigestSchema,
  SalesOrderMinimalResponseSchema,
  SalesOrderRequestBaseSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const salesOrdersRouter = t.router({
  getSalesOrders: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        start_sales_order_date: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_sales_order_date: z.iso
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
        sales_order_no: z
          .string()
          .meta({ examples: ['SO-2024-0001'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({ sales_orders: z.array(SalesOrderDigestSchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSalesOrders: t.procedure
    .input(
      z.intersection(
        z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
        z
          .strictObject({})
          .refine((val) =>
            [
              'sales_order_date',
              'customer_id',
              'billing_creating_method_type',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(val, key)),
          ),
      ),
    )
    .output(SalesOrderMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSalesOrdersId: t.procedure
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
    .output(SalesOrderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSalesOrdersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
          z.strictObject({
            delivery_template_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ description: '納品書テンプレートID', examples: [10001] })
              .exactOptional(),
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
    .output(SalesOrderMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSalesOrdersIdCancellation: t.procedure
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
    .output(SalesOrderMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
