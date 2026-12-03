import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV1Correlation: oc
    .route({
      method: 'GET',
      path: '/v1/correlation',
      summary: 'Correlation',
      description: 'Correlation',
    })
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
    ),
  getV1Indices: oc
    .route({ method: 'GET', path: '/v1/indices', summary: 'Indices', description: 'Indices' })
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
    ),
  getV1InvestorGrades: oc
    .route({
      method: 'GET',
      path: '/v1/investor-grades',
      summary: 'Investor Grades',
      description: 'Investor Grades',
    })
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
    ),
  getV1MarketIndicator: oc
    .route({
      method: 'GET',
      path: '/v1/market-indicator',
      summary: 'Market Indicator',
      description: 'Market Indicator',
    })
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
    ),
  getV1Price: oc
    .route({ method: 'GET', path: '/v1/price', summary: 'Price', description: 'Price' })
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
    ),
  getV1PricePrediction: oc
    .route({
      method: 'GET',
      path: '/v1/price-prediction',
      summary: 'Price Prediction',
      description: 'Price Prediction',
    })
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
    ),
  getV1QuantmetricsTier1: oc
    .route({
      method: 'GET',
      path: '/v1/quantmetrics-tier-1',
      summary: 'Quantmetrics Tier 1',
      description: 'Quantmetrics Tier 1',
    })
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
    ),
  getV1QuantmetricsTier2: oc
    .route({
      method: 'GET',
      path: '/v1/quantmetrics-tier-2',
      summary: 'Quantmetrics Tier 2',
      description: 'Quantmetrics Tier 2',
    })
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
    ),
  getV1ResistanceSupport: oc
    .route({
      method: 'GET',
      path: '/v1/resistance-support',
      summary: 'Resistance & Support',
      description: 'Resistance & Support',
    })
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
    ),
  getV1ScenarioAnalysis: oc
    .route({
      method: 'GET',
      path: '/v1/scenario-analysis',
      summary: 'Scenario Analysis',
      description: 'Scenario Analysis',
    })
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
    ),
  getV1Sentiments: oc
    .route({
      method: 'GET',
      path: '/v1/sentiments',
      summary: 'Sentiments',
      description: 'Sentiments',
    })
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
    ),
  getV1Tokens: oc
    .route({ method: 'GET', path: '/v1/tokens', summary: 'Tokens', description: 'Tokens' })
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
    ),
  getV1TraderGrades: oc
    .route({
      method: 'GET',
      path: '/v1/trader-grades',
      summary: 'Trader Grades',
      description: 'Trader Grades',
    })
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
    ),
  getV1TradingIndicator: oc
    .route({
      method: 'GET',
      path: '/v1/trading-indicator',
      summary: 'Trading Indicator',
      description: 'Trading Indicator',
    })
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
    ),
}
