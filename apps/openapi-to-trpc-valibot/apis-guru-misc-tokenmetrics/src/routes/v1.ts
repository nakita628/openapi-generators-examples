import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Correlation: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Indices: t.procedure
    .input(
      v.partial(
        v.object({
          exchanges: v.pipe(v.string(), v.metadata({ examples: ['binance'] })),
          timeHorizon: v.pipe(v.string(), v.metadata({ examples: ['daily'] })),
          lowCap: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvestorGrades: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketIndicator: t.procedure
    .input(
      v.partial(
        v.object({
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Price: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PricePrediction: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier1: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier2: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResistanceSupport: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScenarioAnalysis: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Sentiments: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      v.partial(
        v.object({
          token_ids: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          token_names: v.pipe(
            v.string(),
            v.metadata({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
          ),
          token_symbols: v.pipe(v.string(), v.metadata({ examples: ['bds, bds, btc'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TraderGrades: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingIndicator: t.procedure
    .input(
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
