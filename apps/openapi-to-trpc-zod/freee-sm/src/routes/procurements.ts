import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  ProcurementDetailSchema,
  ProcurementDigestSchema,
  ProcurementMinimalResponseSchema,
  ProcurementPaymentStatusChangeRequestSchema,
  ProcurementRequestBaseSchema,
  ProcurementUpdateRequestBodySchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const procurementsRouter = t.router({
  getProcurements: t.procedure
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
        start_procurement_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_procurement_date: z.iso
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
        'supplier_ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(9223372036854775808n))
              .meta({ examples: [1001] }),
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
        procurement_no: z
          .string()
          .meta({ examples: ['PR-2024-0001'] })
          .exactOptional(),
        payment_status: z
          .enum(['not_settled', 'partially_settled', 'settled', 'none'])
          .meta({ examples: ['not_settled'] })
          .exactOptional(),
        canceled: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        procurements: z.array(ProcurementDigestSchema),
        meta: PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcurements: t.procedure
    .input(
      z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              [
                'procurement_date',
                'supplier_id',
                'payments_on',
                'payment_method_type',
                'payment_partner_id',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        ProcurementRequestBaseSchema,
      ),
    )
    .output(ProcurementMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProcurementsId: t.procedure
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
    .output(ProcurementDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProcurementsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: z.intersection(WithCompanyIdSchema, ProcurementUpdateRequestBodySchema),
      }),
    )
    .output(ProcurementMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcurementsIdCancellation: t.procedure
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
    .output(ProcurementMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProcurementsIdPaymentStatus: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        body: ProcurementPaymentStatusChangeRequestSchema,
      }),
    )
    .output(ProcurementMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
