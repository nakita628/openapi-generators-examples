import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Correlation: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Indices: t.procedure
    .input(
      z.object({
        exchanges: z
          .string()
          .meta({ examples: ['binance'] })
          .exactOptional(),
        timeHorizon: z
          .string()
          .meta({ examples: ['daily'] })
          .exactOptional(),
        lowCap: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvestorGrades: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketIndicator: t.procedure
    .input(
      z.object({
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Price: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PricePrediction: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier1: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier2: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResistanceSupport: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScenarioAnalysis: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Sentiments: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      z.object({
        token_ids: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        token_names: z
          .string()
          .meta({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] })
          .exactOptional(),
        token_symbols: z
          .string()
          .meta({ examples: ['bds, bds, btc'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TraderGrades: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingIndicator: t.procedure
    .input(
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
