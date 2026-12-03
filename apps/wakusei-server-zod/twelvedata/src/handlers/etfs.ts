import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      cik: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
      include_delisted: z.stringbool().default(false).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
  .input(z.object({ country: z.string().exactOptional(), fund_family: z.string().exactOptional() }))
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      cik: z.string().exactOptional(),
      country: z.string().exactOptional(),
      fund_family: z.string().exactOptional(),
      fund_type: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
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
  .input(z.object({ country: z.string().exactOptional(), fund_type: z.string().exactOptional() }))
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    }),
  )
  .output(GetETFsWorldSummary200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
