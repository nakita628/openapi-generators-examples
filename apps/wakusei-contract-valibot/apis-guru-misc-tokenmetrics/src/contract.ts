import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1Correlation: oc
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
    ),
  getV1Indices: oc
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
    ),
  getV1InvestorGrades: oc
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
    ),
  getV1MarketIndicator: oc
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
    ),
  getV1Price: oc
    .route({ method: 'GET', path: '/v1/price', summary: 'Price', description: 'Price' })
    .input(
      v.object({
        tokens: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] }))),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] }))),
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1000'] }))),
        page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      }),
    ),
  getV1PricePrediction: oc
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
    ),
  getV1QuantmetricsTier1: oc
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
    ),
  getV1QuantmetricsTier2: oc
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
    ),
  getV1ResistanceSupport: oc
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
    ),
  getV1ScenarioAnalysis: oc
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
    ),
  getV1Sentiments: oc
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
    ),
  getV1Tokens: oc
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
    ),
  getV1TraderGrades: oc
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
    ),
  getV1TradingIndicator: oc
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
    ),
}
