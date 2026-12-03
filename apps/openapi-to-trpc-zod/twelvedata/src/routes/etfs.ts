import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FormatEnumSchema,
  GetETFsFamily200ResponseSchema,
  GetETFsList200ResponseSchema,
  GetETFsType200ResponseSchema,
  GetETFsWorld200ResponseSchema,
  GetETFsWorldComposition200ResponseSchema,
  GetETFsWorldPerformance200ResponseSchema,
  GetETFsWorldRisk200ResponseSchema,
  GetETFsWorldSummary200ResponseSchema,
  GetEtf200ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const etfsRouter = t.router({
  getEtfs: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        cik: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        show_plan: z.boolean().default(false).exactOptional(),
        include_delisted: z.boolean().default(false).exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(GetEtf200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsFamily: t.procedure
    .input(
      z.object({ country: z.string().exactOptional(), fund_family: z.string().exactOptional() }),
    )
    .output(GetETFsFamily200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsList: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        cik: z.string().exactOptional(),
        country: z.string().exactOptional(),
        fund_family: z.string().exactOptional(),
        fund_type: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(50n)
          .exactOptional(),
      }),
    )
    .output(GetETFsList200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsType: t.procedure
    .input(z.object({ country: z.string().exactOptional(), fund_type: z.string().exactOptional() }))
    .output(GetETFsType200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsWorld: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetETFsWorld200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsWorldComposition: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetETFsWorldComposition200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsWorldPerformance: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetETFsWorldPerformance200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsWorldRisk: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetETFsWorldRisk200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfsWorldSummary: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetETFsWorldSummary200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
