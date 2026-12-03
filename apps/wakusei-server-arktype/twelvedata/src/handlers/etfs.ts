import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getEtfs = os
  .route({
    method: 'GET',
    path: '/etfs',
    tags: ['reference_data'],
    summary: 'ETFs',
    description:
      'The ETFs endpoint provides a daily updated list of all available Exchange-Traded Funds. It returns an array containing detailed information about each ETF, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of ETFs for portfolio management, investment tracking, or financial analysis.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'cik?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_delisted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetEtf200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsFamily = os
  .route({
    method: 'GET',
    path: '/etfs/family',
    tags: ['etfs'],
    summary: 'ETFs families',
    description:
      'Retrieve a comprehensive list of exchange-traded fund (ETF) families, providing users with detailed information on various ETF groups available in the market. This endpoint is ideal for users looking to explore different ETF categories, compare offerings, or integrate ETF family data into their financial applications.',
  })
  .input(type({ 'country?': type('string'), 'fund_family?': type('string') }))
  .output(GetETFsFamily200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsList = os
  .route({
    method: 'GET',
    path: '/etfs/list',
    tags: ['etfs'],
    summary: 'ETFs directory',
    description:
      'The ETFs directory endpoint provides a daily updated list of exchange-traded funds, sorted by total assets in descending order. This endpoint is useful for retrieving comprehensive ETF data, including fund names and asset values, to assist users in quickly identifying the ETFs available.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'cik?': type('string'),
      'country?': type('string'),
      'fund_family?': type('string'),
      'fund_type?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetETFsList200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsType = os
  .route({
    method: 'GET',
    path: '/etfs/type',
    tags: ['etfs'],
    summary: 'ETFs types',
    description:
      'The ETFs Types endpoint provides a concise list of ETF categories by market (e.g., Singapore, United States), including types like "Equity Precious Metals" and "Large Blend." It supports targeted investment research and portfolio diversification.',
  })
  .input(type({ 'country?': type('string'), 'fund_type?': type('string') }))
  .output(GetETFsType200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsWorld = os
  .route({
    method: 'GET',
    path: '/etfs/world',
    tags: ['etfs'],
    summary: 'ETF full data',
    description:
      'The ETF full data endpoint provides detailed information about global Exchange-Traded Funds. It returns comprehensive data, including a summary, performance metrics, risk assessment, and composition details. This endpoint is ideal for users seeking an in-depth analysis of worldwide ETFs, enabling them to access key financial metrics and portfolio breakdowns.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'country?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetETFsWorld200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsWorldComposition = os
  .route({
    method: 'GET',
    path: '/etfs/world/composition',
    tags: ['etfs'],
    summary: 'Composition',
    description:
      'The ETFs composition endpoint provides detailed information about the composition of global Exchange-Traded Funds. It returns data on the sectors included in the ETF, specific holding details, and the weighted exposure of each component. This endpoint is useful for users who need to understand the specific makeup and sector distribution of an ETF portfolio.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'country?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetETFsWorldComposition200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsWorldPerformance = os
  .route({
    method: 'GET',
    path: '/etfs/world/performance',
    tags: ['etfs'],
    summary: 'Performance',
    description:
      'The ETFs performance endpoint provides comprehensive performance data for exchange-traded funds globally. It returns detailed metrics such as trailing returns and annual returns, enabling users to evaluate the historical performance of various ETFs. This endpoint is ideal for users looking to compare ETF performance over different time periods and assess their investment potential.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'country?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetETFsWorldPerformance200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsWorldRisk = os
  .route({
    method: 'GET',
    path: '/etfs/world/risk',
    tags: ['etfs'],
    summary: 'Risk',
    description:
      'The ETFs risk endpoint provides essential risk metrics for global Exchange Traded Funds. It returns data such as volatility, beta, and other risk-related indicators, enabling users to assess the potential risk associated with investing in various ETFs worldwide.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'country?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetETFsWorldRisk200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfsWorldSummary = os
  .route({
    method: 'GET',
    path: '/etfs/world/summary',
    tags: ['etfs'],
    summary: 'Summary',
    description:
      'The ETFs summary endpoint provides a concise overview of global Exchange-Traded Funds. It returns key data points such as ETF names, symbols, and current market values, enabling users to quickly assess the performance and status of various international ETFs. This summary is ideal for users who need a snapshot of the global ETF landscape without delving into detailed analysis.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'country?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetETFsWorldSummary200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
