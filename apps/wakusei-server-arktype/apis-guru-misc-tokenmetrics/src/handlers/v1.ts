import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1Correlation = os
  .route({
    method: 'GET',
    path: '/v1/correlation',
    summary: 'Correlation',
    description: 'Correlation',
  })
  .input(type({ 'tokens?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Indices = os
  .route({ method: 'GET', path: '/v1/indices', summary: 'Indices', description: 'Indices' })
  .input(
    type({
      'exchanges?': type('string'),
      'timeHorizon?': type('string'),
      'lowCap?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string'),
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
    type({
      'tokens?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string'),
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
    type({ 'startDate?': type('string'), 'endDate?': type('string'), 'limit?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Price = os
  .route({ method: 'GET', path: '/v1/price', summary: 'Price', description: 'Price' })
  .input(
    type({
      'tokens?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string'),
      'page?': type('string'),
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
  .input(type({ 'tokens?': type('string'), 'date?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuantmetricsTier1 = os
  .route({
    method: 'GET',
    path: '/v1/quantmetrics-tier-1',
    summary: 'Quantmetrics Tier 1',
    description: 'Quantmetrics Tier 1',
  })
  .input(type({ 'tokens?': type('string'), 'date?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuantmetricsTier2 = os
  .route({
    method: 'GET',
    path: '/v1/quantmetrics-tier-2',
    summary: 'Quantmetrics Tier 2',
    description: 'Quantmetrics Tier 2',
  })
  .input(type({ 'tokens?': type('string'), 'date?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ResistanceSupport = os
  .route({
    method: 'GET',
    path: '/v1/resistance-support',
    summary: 'Resistance & Support',
    description: 'Resistance & Support',
  })
  .input(
    type({
      'tokens?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string'),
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
  .input(type({ 'tokens?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Sentiments = os
  .route({
    method: 'GET',
    path: '/v1/sentiments',
    summary: 'Sentiments',
    description: 'Sentiments',
  })
  .input(
    type({
      'tokens?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tokens = os
  .route({ method: 'GET', path: '/v1/tokens', summary: 'Tokens', description: 'Tokens' })
  .input(
    type({
      'token_ids?': type('string'),
      'token_names?': type('string'),
      'token_symbols?': type('string'),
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
    type({
      'tokens?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string'),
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
  .input(type({ 'tokens?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
