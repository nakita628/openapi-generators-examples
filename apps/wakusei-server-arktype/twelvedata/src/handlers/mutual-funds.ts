import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FormatEnumSchema,
  GetMutualFundsFamily200ResponseSchema,
  GetMutualFundsList200ResponseSchema,
  GetMutualFundsType200ResponseSchema,
  GetMutualFundsWorld200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseSchema,
  GetMutualFundsWorldPerformance200ResponseSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseSchema,
  GetMutualFundsWorldRatings200ResponseSchema,
  GetMutualFundsWorldRisk200ResponseSchema,
  GetMutualFundsWorldSummary200ResponseSchema,
  GetMutualFundsWorldSustainability200ResponseSchema,
} from '../components'

export const getMutualFundsFamily = os
  .route({
    method: 'GET',
    path: '/mutual_funds/family',
    tags: ['mutual_funds'],
    summary: 'MFs families',
    description:
      'The mutual funds family endpoint provides a comprehensive list of MF families, which are groups of mutual funds managed by the same investment company. This data is useful for users looking to explore or compare different fund families, understand the range of investment options offered by each, and identify potential investment opportunities within specific fund families.',
  })
  .input(type({ 'fund_family?': type('string'), 'country?': type('string') }))
  .output(GetMutualFundsFamily200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsList = os
  .route({
    method: 'GET',
    path: '/mutual_funds/list',
    tags: ['mutual_funds'],
    summary: 'MFs directory',
    description:
      'The mutual funds directory endpoint provides a daily updated list of mutual funds, sorted in descending order by their total assets value. This endpoint is useful for retrieving an organized overview of available mutual funds.',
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
      'performance_rating?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'risk_rating?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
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
  .output(GetMutualFundsList200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsType = os
  .route({
    method: 'GET',
    path: '/mutual_funds/type',
    tags: ['mutual_funds'],
    summary: 'MFs types',
    description:
      'This endpoint provides detailed information on various types of mutual funds, such as equity, bond, and balanced funds, allowing users to understand the different investment options available.',
  })
  .input(type({ 'fund_type?': type('string'), 'country?': type('string') }))
  .output(GetMutualFundsType200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorld = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world',
    tags: ['mutual_funds'],
    summary: 'MF full data',
    description:
      'The mutual full data endpoint provides detailed information about global mutual funds. It returns a comprehensive dataset that includes a summary of the fund, its performance metrics, risk assessment, ratings, asset composition, purchase details, and sustainability factors. This endpoint is essential for users seeking in-depth insights into mutual funds on a global scale, allowing them to evaluate various aspects such as investment performance, risk levels, and environmental impact.',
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
  .output(GetMutualFundsWorld200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldComposition = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/composition',
    tags: ['mutual_funds'],
    summary: 'Composition',
    description:
      'The mutual funds compositions endpoint provides detailed information about the portfolio composition of a specified mutual fund. It returns data on sector allocations, individual holdings, and their respective weighted exposures. This endpoint is useful for users seeking to understand the investment distribution and risk profile of a mutual fund.',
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
  .output(GetMutualFundsWorldComposition200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldPerformance = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/performance',
    tags: ['mutual_funds'],
    summary: 'Performance',
    description:
      'The mutual funds performances endpoint provides comprehensive performance data for mutual funds globally. It returns metrics such as trailing returns, annual returns, quarterly returns, and load-adjusted returns.',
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
  .output(GetMutualFundsWorldPerformance200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldPurchaseInfo = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/purchase_info',
    tags: ['mutual_funds'],
    summary: 'Purchase info',
    description:
      'The mutual funds purchase information endpoint provides detailed purchasing details for global mutual funds. It returns data on minimum investment requirements, current pricing, and a list of brokerages where the mutual fund can be purchased. This endpoint is useful for users looking to understand the entry requirements and options available for investing in specific mutual funds.',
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
  .output(GetMutualFundsWorldPurchaseInfo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldRatings = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/ratings',
    tags: ['mutual_funds'],
    summary: 'Ratings',
    description:
      'The mutual funds ratings endpoint provides detailed ratings for mutual funds across global markets. It returns data on the performance and quality of mutual funds, including ratings calculated in-house by Twelve Data and from various financial institutions.',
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
  .output(GetMutualFundsWorldRatings200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldRisk = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/risk',
    tags: ['mutual_funds'],
    summary: 'Risk',
    description:
      'The mutual funds risk endpoint provides detailed risk metrics for global mutual funds. It returns data such as standard deviation, beta, and Sharpe ratio, which help assess the volatility and risk profile of mutual funds across different markets.',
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
  .output(GetMutualFundsWorldRisk200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldSummary = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/summary',
    tags: ['mutual_funds'],
    summary: 'Summary',
    description:
      'The mutual funds summary endpoint provides a concise overview of global mutual funds, including key details such as fund name, symbol, asset class, and region. This endpoint is useful for quickly obtaining essential information about various mutual funds worldwide, aiding in the comparison and selection of funds for investment portfolios.',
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
  .output(GetMutualFundsWorldSummary200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMutualFundsWorldSustainability = os
  .route({
    method: 'GET',
    path: '/mutual_funds/world/sustainability',
    tags: ['mutual_funds'],
    summary: 'Sustainability',
    description:
      'The mutual funds sustainability endpoint provides detailed information on the sustainability and Environmental, Social, and Governance (ESG) ratings of global mutual funds. It returns data such as ESG scores, sustainability metrics, and fund identifiers.',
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
  .output(GetMutualFundsWorldSustainability200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
