import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CurrenciesHistory: t.procedure
    .input(
      z.object({
        pairs: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesHistorySupported: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRate: t.procedure
    .input(z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(RateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRateSupported: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummary: t.procedure
    .input(z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummarySupported: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkHistory: t.procedure
    .input(
      z.object({
        metals: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        historicalfx: z.boolean().exactOptional(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSummary: t.procedure
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSupported: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotHistory: t.procedure
    .input(
      z.object({
        metals: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        historicalfx: z.boolean().exactOptional(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformance: t.procedure
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformanceAnnual: t.procedure
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        years: z.int32().exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioHistory: t.procedure
    .input(
      z.object({
        pairs: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioSummary: t.procedure
    .input(z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSummary: t.procedure
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSupported: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSupportedCurrency: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
