import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OtherCostDetailSchema,
  OtherCostMinimalResponseSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const otherCostsRouter = t.router({
  getOtherCosts: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        start_amount_excluding_tax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .exactOptional(),
        end_amount_excluding_tax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .exactOptional(),
        'business_ids[]': z
          .array(
            z
              .string()
              .length(26)
              .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          )
          .exactOptional(),
        other_cost_no: z
          .string()
          .meta({ examples: ['OC-2024-0001'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        start_incurred_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_incurred_date: z.iso
          .date()
          .meta({ examples: ['2025-12-31'] })
          .exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({ other_costs: z.array(OtherCostDetailSchema), meta: PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOtherCosts: t.procedure
    .input(
      z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          amount_excluding_tax: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-999999999999n).max(999999999999n))
            .meta({ description: '税抜金額', examples: [10000] }),
          incurred_date: z.iso.date().meta({ description: '発生日', examples: ['2025-04-01'] }),
          memo: z
            .string()
            .nullable()
            .meta({ description: 'メモ', examples: ['その他原価メモ'] })
            .exactOptional(),
        }),
      ),
    )
    .output(OtherCostMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOtherCostsId: t.procedure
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
    .output(OtherCostDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOtherCostsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(
          WithCompanyIdSchema,
          z.strictObject({
            business_id: z
              .string()
              .length(26)
              .nullable()
              .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
              .exactOptional(),
            amount_excluding_tax: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-999999999999n).max(999999999999n))
              .meta({ description: '税抜金額', examples: [10000] })
              .exactOptional(),
            incurred_date: z.iso
              .date()
              .meta({ description: '発生日', examples: ['2025-04-01'] })
              .exactOptional(),
            memo: z
              .string()
              .nullable()
              .meta({ description: 'メモ', examples: ['その他原価メモ'] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(OtherCostMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOtherCostsIdRestoration: t.procedure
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
    .output(OtherCostMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOtherCostsIdCancellation: t.procedure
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
    .output(OtherCostMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
