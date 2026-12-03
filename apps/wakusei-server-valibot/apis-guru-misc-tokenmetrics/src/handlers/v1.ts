import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1Correlation = os
  .route({
    method: 'GET',
    path: '/v1/correlation',
    summary: 'Correlation',
    description: 'Correlation',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Indices = os
  .route({ method: 'GET', path: '/v1/indices', summary: 'Indices', description: 'Indices' })
  .input(
    v.object({
      exchanges: v.optional(v.pipe(v.string(), v.metadata({ examples: ['binance'] }))),
      timeHorizon: v.optional(v.pipe(v.string(), v.metadata({ examples: ['daily'] }))),
      lowCap: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvestorGrades = os
  .route({
    method: 'GET',
    path: '/v1/investor-grades',
    summary: 'Investor Grades',
    description: 'Investor Grades',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MarketIndicator = os
  .route({
    method: 'GET',
    path: '/v1/market-indicator',
    summary: 'Market Indicator',
    description: 'Market Indicator',
  })
  .input(
    v.object({
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Price = os
  .route({ method: 'GET', path: '/v1/price', summary: 'Price', description: 'Price' })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
      page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PricePrediction = os
  .route({
    method: 'GET',
    path: '/v1/price-prediction',
    summary: 'Price Prediction',
    description: 'Price Prediction',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuantmetricsTier1 = os
  .route({
    method: 'GET',
    path: '/v1/quantmetrics-tier-1',
    summary: 'Quantmetrics Tier 1',
    description: 'Quantmetrics Tier 1',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuantmetricsTier2 = os
  .route({
    method: 'GET',
    path: '/v1/quantmetrics-tier-2',
    summary: 'Quantmetrics Tier 2',
    description: 'Quantmetrics Tier 2',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ResistanceSupport = os
  .route({
    method: 'GET',
    path: '/v1/resistance-support',
    summary: 'Resistance & Support',
    description: 'Resistance & Support',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ScenarioAnalysis = os
  .route({
    method: 'GET',
    path: '/v1/scenario-analysis',
    summary: 'Scenario Analysis',
    description: 'Scenario Analysis',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Sentiments = os
  .route({
    method: 'GET',
    path: '/v1/sentiments',
    summary: 'Sentiments',
    description: 'Sentiments',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tokens = os
  .route({ method: 'GET', path: '/v1/tokens', summary: 'Tokens', description: 'Tokens' })
  .input(
    v.object({
      token_ids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      token_names: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
        ),
      ),
      token_symbols: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bds, bds, btc'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TraderGrades = os
  .route({
    method: 'GET',
    path: '/v1/trader-grades',
    summary: 'Trader Grades',
    description: 'Trader Grades',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TradingIndicator = os
  .route({
    method: 'GET',
    path: '/v1/trading-indicator',
    summary: 'Trading Indicator',
    description: 'Trading Indicator',
  })
  .input(
    v.object({
      tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
