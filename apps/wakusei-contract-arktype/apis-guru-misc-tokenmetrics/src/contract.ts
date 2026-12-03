import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getV1Correlation: oc
    .route({
      method: 'GET',
      path: '/v1/correlation',
      summary: 'Correlation',
      description: 'Correlation',
    })
    .input(type({ 'tokens?': type('string'), 'limit?': type('string') })),
  getV1Indices: oc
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
    ),
  getV1InvestorGrades: oc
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
    ),
  getV1MarketIndicator: oc
    .route({
      method: 'GET',
      path: '/v1/market-indicator',
      summary: 'Market Indicator',
      description: 'Market Indicator',
    })
    .input(
      type({ 'startDate?': type('string'), 'endDate?': type('string'), 'limit?': type('string') }),
    ),
  getV1Price: oc
    .route({ method: 'GET', path: '/v1/price', summary: 'Price', description: 'Price' })
    .input(
      type({
        'tokens?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string'),
        'page?': type('string'),
      }),
    ),
  getV1PricePrediction: oc
    .route({
      method: 'GET',
      path: '/v1/price-prediction',
      summary: 'Price Prediction',
      description: 'Price Prediction',
    })
    .input(type({ 'tokens?': type('string'), 'date?': type('string'), 'limit?': type('string') })),
  getV1QuantmetricsTier1: oc
    .route({
      method: 'GET',
      path: '/v1/quantmetrics-tier-1',
      summary: 'Quantmetrics Tier 1',
      description: 'Quantmetrics Tier 1',
    })
    .input(type({ 'tokens?': type('string'), 'date?': type('string'), 'limit?': type('string') })),
  getV1QuantmetricsTier2: oc
    .route({
      method: 'GET',
      path: '/v1/quantmetrics-tier-2',
      summary: 'Quantmetrics Tier 2',
      description: 'Quantmetrics Tier 2',
    })
    .input(type({ 'tokens?': type('string'), 'date?': type('string'), 'limit?': type('string') })),
  getV1ResistanceSupport: oc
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
    ),
  getV1ScenarioAnalysis: oc
    .route({
      method: 'GET',
      path: '/v1/scenario-analysis',
      summary: 'Scenario Analysis',
      description: 'Scenario Analysis',
    })
    .input(type({ 'tokens?': type('string'), 'limit?': type('string') })),
  getV1Sentiments: oc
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
    ),
  getV1Tokens: oc
    .route({ method: 'GET', path: '/v1/tokens', summary: 'Tokens', description: 'Tokens' })
    .input(
      type({
        'token_ids?': type('string'),
        'token_names?': type('string'),
        'token_symbols?': type('string'),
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
      type({
        'tokens?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string'),
      }),
    ),
  getV1TradingIndicator: oc
    .route({
      method: 'GET',
      path: '/v1/trading-indicator',
      summary: 'Trading Indicator',
      description: 'Trading Indicator',
    })
    .input(type({ 'tokens?': type('string'), 'limit?': type('string') })),
}
