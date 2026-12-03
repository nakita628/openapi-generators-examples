import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BusinessPhase2Schema,
  CustomFieldDefinitionSchema,
  DealLineTypeSchema,
  Employee2Schema,
  MasterItemSchema,
  MasterMemberSchema,
  SalesProgression2Schema,
} from '../components'

const t = initTRPC.create()

export const masterRouter = t.router({
  getMasterBusinessPhases: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    )
    .output(z.strictObject({ business_phases: z.array(BusinessPhase2Schema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterSalesProgressions: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    )
    .output(z.strictObject({ sales_progressions: z.array(SalesProgression2Schema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterItems: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
        limit: z.int32().min(1).max(500).default(100).exactOptional(),
        type: z.enum(['sales', 'procurement']),
      }),
    )
    .output(z.strictObject({ items: z.array(MasterItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDealLineTypes: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        type: z.enum(['sales', 'procurement']),
      }),
    )
    .output(z.strictObject({ deal_line_types: z.array(DealLineTypeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterEmployees: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
        limit: z.int32().min(1).max(500).default(100).exactOptional(),
      }),
    )
    .output(z.strictObject({ employees: z.array(Employee2Schema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterMembers: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        offset: z.int32().min(0).max(2147483647).default(0).exactOptional(),
        limit: z.int32().min(1).max(500).default(100).exactOptional(),
      }),
    )
    .output(z.strictObject({ members: z.array(MasterMemberSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterCustomFieldsBusinessDefinitions: t.procedure
    .input(
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    )
    .output(z.strictObject({ custom_field_definitions: z.array(CustomFieldDefinitionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
