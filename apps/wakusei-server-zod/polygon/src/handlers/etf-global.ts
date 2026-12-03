import { os } from '@orpc/server'
import * as z from 'zod'

export const getEtfGlobalV1Analytics = os
  .route({
    method: 'GET',
    path: '/etf-global/v1/analytics',
    tags: ['etfglobal'],
    description:
      'ETF Global analytics data containing risk scores, reward metrics, and quantitative analysis for ETF composite tickers.',
    successDescription: 'A list of results.',
  })
  .input(
    z.object({
      composite_ticker: z.string().exactOptional(),
      'composite_ticker.any_of': z.string().exactOptional(),
      'composite_ticker.gt': z.string().exactOptional(),
      'composite_ticker.gte': z.string().exactOptional(),
      'composite_ticker.lt': z.string().exactOptional(),
      'composite_ticker.lte': z.string().exactOptional(),
      processed_date: z.string().exactOptional(),
      'processed_date.gt': z.string().exactOptional(),
      'processed_date.gte': z.string().exactOptional(),
      'processed_date.lt': z.string().exactOptional(),
      'processed_date.lte': z.string().exactOptional(),
      effective_date: z.string().exactOptional(),
      'effective_date.gt': z.string().exactOptional(),
      'effective_date.gte': z.string().exactOptional(),
      'effective_date.lt': z.string().exactOptional(),
      'effective_date.lte': z.string().exactOptional(),
      risk_total_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'risk_total_score.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'risk_total_score.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'risk_total_score.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'risk_total_score.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      reward_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'reward_score.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'reward_score.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'reward_score.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'reward_score.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_total_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_total_score.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_total_score.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_total_score.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_total_score.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_grade: z.string().exactOptional(),
      'quant_grade.any_of': z.string().exactOptional(),
      'quant_grade.gt': z.string().exactOptional(),
      'quant_grade.gte': z.string().exactOptional(),
      'quant_grade.lt': z.string().exactOptional(),
      'quant_grade.lte': z.string().exactOptional(),
      quant_composite_technical: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_technical.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_technical.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_technical.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_technical.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_composite_sentiment: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_sentiment.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_sentiment.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_sentiment.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_sentiment.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_composite_behavioral: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_behavioral.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_behavioral.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_behavioral.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_behavioral.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_composite_fundamental: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_fundamental.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_fundamental.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_fundamental.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_fundamental.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_composite_global: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_global.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_global.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_global.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_global.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quant_composite_quality: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_quality.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_quality.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_quality.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'quant_composite_quality.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('composite_ticker.asc').exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            composite_ticker: z
              .string()
              .meta({
                description:
                  'The stock ticker symbol used to identify this ETF product on exchanges.',
              })
              .exactOptional(),
            effective_date: z.iso
              .date()
              .meta({
                description:
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              })
              .exactOptional(),
            processed_date: z.iso
              .date()
              .meta({
                description: 'The date showing when ETF Global received and processed the data.',
              })
              .exactOptional(),
            quant_composite_behavioral: z
              .number()
              .meta({
                description:
                  'Behavioral analysis score measuring investor psychology and market behavior patterns.',
              })
              .exactOptional(),
            quant_composite_fundamental: z
              .number()
              .meta({
                description:
                  'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
              })
              .exactOptional(),
            quant_composite_global: z
              .number()
              .meta({
                description:
                  'Overall global theme score combining sector and country analysis for macro investment views.',
              })
              .exactOptional(),
            quant_composite_quality: z
              .number()
              .meta({
                description:
                  'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
              })
              .exactOptional(),
            quant_composite_sentiment: z
              .number()
              .meta({
                description:
                  'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
              })
              .exactOptional(),
            quant_composite_technical: z
              .number()
              .meta({
                description:
                  'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
              })
              .exactOptional(),
            quant_fundamental_div: z
              .number()
              .meta({
                description:
                  "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
              })
              .exactOptional(),
            quant_fundamental_pb: z
              .number()
              .meta({
                description:
                  "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
              })
              .exactOptional(),
            quant_fundamental_pcf: z
              .number()
              .meta({
                description:
                  "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
              })
              .exactOptional(),
            quant_fundamental_pe: z
              .number()
              .meta({
                description:
                  "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
              })
              .exactOptional(),
            quant_global_country: z
              .number()
              .meta({
                description:
                  'Quantitative score analyzing global country themes and country-specific market factors.',
              })
              .exactOptional(),
            quant_global_sector: z
              .number()
              .meta({
                description:
                  'Quantitative score analyzing global sector themes and sector-specific performance factors.',
              })
              .exactOptional(),
            quant_grade: z
              .string()
              .meta({
                description:
                  "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
              })
              .exactOptional(),
            quant_quality_diversification: z
              .number()
              .meta({
                description:
                  'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
              })
              .exactOptional(),
            quant_quality_firm: z
              .number()
              .meta({
                description:
                  "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
              })
              .exactOptional(),
            quant_quality_liquidity: z
              .number()
              .meta({
                description:
                  'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
              })
              .exactOptional(),
            quant_sentiment_iv: z
              .number()
              .meta({
                description:
                  'Market sentiment score derived from implied volatility levels in options markets.',
              })
              .exactOptional(),
            quant_sentiment_pc: z
              .number()
              .meta({
                description:
                  'Market sentiment score derived from put/call option ratios and options activity.',
              })
              .exactOptional(),
            quant_sentiment_si: z
              .number()
              .meta({
                description:
                  'Market sentiment score based on short interest levels and short selling activity.',
              })
              .exactOptional(),
            quant_technical_it: z
              .number()
              .meta({
                description:
                  'Intermediate-term technical analysis score evaluating medium-term price trends.',
              })
              .exactOptional(),
            quant_technical_lt: z
              .number()
              .meta({
                description:
                  'Long-term technical analysis score assessing extended price trend patterns.',
              })
              .exactOptional(),
            quant_technical_st: z
              .number()
              .meta({
                description:
                  'Short-term technical analysis score based on recent price movements and trading patterns.',
              })
              .exactOptional(),
            quant_total_score: z
              .number()
              .meta({
                description:
                  "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
              })
              .exactOptional(),
            reward_score: z
              .number()
              .meta({
                description:
                  "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
              })
              .exactOptional(),
            risk_country: z
              .number()
              .meta({
                description:
                  "A component score assessing country-specific risks based on the ETF's geographic exposure.",
              })
              .exactOptional(),
            risk_deviation: z
              .number()
              .meta({
                description:
                  'A component score measuring how much the ETF deviates from expected performance.',
              })
              .exactOptional(),
            risk_efficiency: z
              .number()
              .meta({
                description:
                  'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
              })
              .exactOptional(),
            risk_liquidity: z
              .number()
              .meta({
                description:
                  'A component score measuring the liquidity risk and ease of trading the ETF.',
              })
              .exactOptional(),
            risk_structure: z
              .number()
              .meta({
                description:
                  "A component score evaluating risks related to the ETF's structural design and mechanics.",
              })
              .exactOptional(),
            risk_total_score: z
              .number()
              .meta({
                description:
                  "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
              })
              .exactOptional(),
            risk_volatility: z
              .number()
              .meta({
                description:
                  "A component score measuring the volatility risk of the ETF's price movements.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfGlobalV1Constituents = os
  .route({
    method: 'GET',
    path: '/etf-global/v1/constituents',
    tags: ['etfglobal'],
    description:
      'ETF Global constituents data containing detailed information about the securities held within ETFs, including weights, market values, and security identifiers.',
    successDescription: 'A list of results.',
  })
  .input(
    z.object({
      composite_ticker: z.string().exactOptional(),
      'composite_ticker.any_of': z.string().exactOptional(),
      'composite_ticker.gt': z.string().exactOptional(),
      'composite_ticker.gte': z.string().exactOptional(),
      'composite_ticker.lt': z.string().exactOptional(),
      'composite_ticker.lte': z.string().exactOptional(),
      constituent_ticker: z.string().exactOptional(),
      'constituent_ticker.any_of': z.string().exactOptional(),
      'constituent_ticker.gt': z.string().exactOptional(),
      'constituent_ticker.gte': z.string().exactOptional(),
      'constituent_ticker.lt': z.string().exactOptional(),
      'constituent_ticker.lte': z.string().exactOptional(),
      effective_date: z.string().exactOptional(),
      'effective_date.gt': z.string().exactOptional(),
      'effective_date.gte': z.string().exactOptional(),
      'effective_date.lt': z.string().exactOptional(),
      'effective_date.lte': z.string().exactOptional(),
      processed_date: z.string().exactOptional(),
      'processed_date.gt': z.string().exactOptional(),
      'processed_date.gte': z.string().exactOptional(),
      'processed_date.lt': z.string().exactOptional(),
      'processed_date.lte': z.string().exactOptional(),
      us_code: z.string().exactOptional(),
      'us_code.any_of': z.string().exactOptional(),
      'us_code.gt': z.string().exactOptional(),
      'us_code.gte': z.string().exactOptional(),
      'us_code.lt': z.string().exactOptional(),
      'us_code.lte': z.string().exactOptional(),
      isin: z.string().exactOptional(),
      'isin.any_of': z.string().exactOptional(),
      'isin.gt': z.string().exactOptional(),
      'isin.gte': z.string().exactOptional(),
      'isin.lt': z.string().exactOptional(),
      'isin.lte': z.string().exactOptional(),
      figi: z.string().exactOptional(),
      'figi.any_of': z.string().exactOptional(),
      'figi.gt': z.string().exactOptional(),
      'figi.gte': z.string().exactOptional(),
      'figi.lt': z.string().exactOptional(),
      'figi.lte': z.string().exactOptional(),
      sedol: z.string().exactOptional(),
      'sedol.any_of': z.string().exactOptional(),
      'sedol.gt': z.string().exactOptional(),
      'sedol.gte': z.string().exactOptional(),
      'sedol.lt': z.string().exactOptional(),
      'sedol.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('composite_ticker.asc').exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            asset_class: z
              .string()
              .meta({
                description:
                  'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
              })
              .exactOptional(),
            composite_ticker: z
              .string()
              .meta({
                description:
                  'The stock ticker symbol of the ETF that holds these constituent securities.',
              })
              .exactOptional(),
            constituent_name: z
              .string()
              .meta({
                description: 'The full company or security name of the constituent holding.',
              })
              .exactOptional(),
            constituent_rank: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
              }),
            constituent_ticker: z
              .string()
              .meta({
                description:
                  'The stock ticker symbol of the individual security held within the ETF.',
              })
              .exactOptional(),
            country_of_exchange: z
              .string()
              .meta({
                description:
                  'The country where the exchange that lists this constituent security is located.',
              })
              .exactOptional(),
            currency_traded: z
              .string()
              .meta({
                description:
                  'The local currency in which this constituent security is denominated and traded.',
              })
              .exactOptional(),
            effective_date: z.iso
              .date()
              .meta({
                description:
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              }),
            exchange: z
              .string()
              .meta({
                description:
                  'The name of the stock exchange where this constituent security is primarily traded.',
              })
              .exactOptional(),
            figi: z
              .string()
              .meta({
                description:
                  'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
              })
              .exactOptional(),
            isin: z
              .string()
              .meta({
                description:
                  'The International Securities Identification Number, a global standard for identifying securities.',
              })
              .exactOptional(),
            market_value: z
              .number()
              .meta({
                description: 'The total market value of this constituent position held by the ETF.',
              })
              .exactOptional(),
            processed_date: z.iso
              .date()
              .meta({
                description: 'The date showing when ETF Global received and processed the data.',
              })
              .exactOptional(),
            security_type: z
              .string()
              .meta({
                description:
                  "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
              })
              .exactOptional(),
            sedol: z
              .string()
              .meta({
                description:
                  'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
              })
              .exactOptional(),
            shares_held: z
              .number()
              .meta({
                description:
                  'The number of shares of this constituent security that the ETF currently owns.',
              })
              .exactOptional(),
            us_code: z
              .string()
              .meta({
                description: 'A unique identifier code for the constituent security in US markets.',
              })
              .exactOptional(),
            weight: z
              .number()
              .meta({
                description:
                  "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfGlobalV1FundFlows = os
  .route({
    method: 'GET',
    path: '/etf-global/v1/fund-flows',
    tags: ['etfglobal'],
    description:
      'ETF Global fund flow data containing information about ETF share movements, net asset values, and fund flow metrics.',
    successDescription: 'A list of results.',
  })
  .input(
    z.object({
      processed_date: z.string().exactOptional(),
      'processed_date.gt': z.string().exactOptional(),
      'processed_date.gte': z.string().exactOptional(),
      'processed_date.lt': z.string().exactOptional(),
      'processed_date.lte': z.string().exactOptional(),
      effective_date: z.string().exactOptional(),
      'effective_date.gt': z.string().exactOptional(),
      'effective_date.gte': z.string().exactOptional(),
      'effective_date.lt': z.string().exactOptional(),
      'effective_date.lte': z.string().exactOptional(),
      composite_ticker: z.string().exactOptional(),
      'composite_ticker.any_of': z.string().exactOptional(),
      'composite_ticker.gt': z.string().exactOptional(),
      'composite_ticker.gte': z.string().exactOptional(),
      'composite_ticker.lt': z.string().exactOptional(),
      'composite_ticker.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('composite_ticker.asc').exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            composite_ticker: z
              .string()
              .meta({
                description: 'The stock ticker symbol used to identify this ETF on exchanges.',
              })
              .exactOptional(),
            effective_date: z.iso
              .date()
              .meta({
                description:
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              })
              .exactOptional(),
            fund_flow: z
              .number()
              .meta({
                description:
                  'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
              })
              .exactOptional(),
            nav: z
              .number()
              .meta({
                description:
                  "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
              })
              .exactOptional(),
            processed_date: z.iso
              .date()
              .meta({
                description: 'The date showing when ETF Global received and processed the data.',
              })
              .exactOptional(),
            shares_outstanding: z
              .number()
              .meta({
                description:
                  'The total number of ETF shares currently issued and outstanding in the market.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfGlobalV1Profiles = os
  .route({
    method: 'GET',
    path: '/etf-global/v1/profiles',
    tags: ['etfglobal'],
    description:
      'ETF Global industry profile data containing comprehensive ETF metadata including financial metrics, operational details, and exposure information.',
    successDescription: 'A list of results.',
  })
  .input(
    z.object({
      processed_date: z.string().exactOptional(),
      'processed_date.gt': z.string().exactOptional(),
      'processed_date.gte': z.string().exactOptional(),
      'processed_date.lt': z.string().exactOptional(),
      'processed_date.lte': z.string().exactOptional(),
      effective_date: z.string().exactOptional(),
      'effective_date.gt': z.string().exactOptional(),
      'effective_date.gte': z.string().exactOptional(),
      'effective_date.lt': z.string().exactOptional(),
      'effective_date.lte': z.string().exactOptional(),
      composite_ticker: z.string().exactOptional(),
      'composite_ticker.any_of': z.string().exactOptional(),
      'composite_ticker.gt': z.string().exactOptional(),
      'composite_ticker.gte': z.string().exactOptional(),
      'composite_ticker.lt': z.string().exactOptional(),
      'composite_ticker.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('composite_ticker.asc').exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            administrator: z
              .string()
              .meta({ description: 'The administrator of the ETF.' })
              .exactOptional(),
            advisor: z
              .string()
              .meta({ description: 'The investment advisor of the ETF.' })
              .exactOptional(),
            asset_class: z
              .string()
              .meta({
                description:
                  'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
              })
              .exactOptional(),
            aum: z
              .number()
              .meta({
                description:
                  'The total assets under management, representing the current market value of all assets held by the ETF.',
              })
              .exactOptional(),
            avg_daily_trading_volume: z
              .number()
              .meta({
                description:
                  'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
              })
              .exactOptional(),
            bid_ask_spread: z
              .number()
              .meta({
                description:
                  'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
              })
              .exactOptional(),
            call_volume: z.number().meta({ description: 'Call options volume.' }).exactOptional(),
            category: z
              .string()
              .meta({
                description:
                  "The broad investment category that describes the ETF's investment focus and strategy.",
              })
              .exactOptional(),
            composite_ticker: z
              .string()
              .meta({
                description:
                  'The stock ticker symbol used to identify this ETF product on exchanges.',
              })
              .exactOptional(),
            coupon_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Coupon exposure breakdown for fixed income ETFs.' })
              .exactOptional(),
            creation_fee: z
              .number()
              .meta({ description: 'The fee for creating new shares of the ETF.' })
              .exactOptional(),
            creation_unit_size: z
              .number()
              .meta({ description: 'The size of creation units for the ETF.' })
              .exactOptional(),
            currency_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Currency exposure breakdown of the ETF.' })
              .exactOptional(),
            custodian: z
              .string()
              .meta({ description: 'The custodian of the ETF assets.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The official name and description of the ETF product.' })
              .exactOptional(),
            development_class: z
              .string()
              .meta({
                description:
                  'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
              })
              .exactOptional(),
            discount_premium: z
              .number()
              .meta({ description: 'Discount or premium to net asset value.' })
              .exactOptional(),
            distribution_frequency: z
              .string()
              .meta({ description: 'How frequently the ETF makes distributions.' })
              .exactOptional(),
            distributor: z
              .string()
              .meta({ description: 'The distributor of the ETF.' })
              .exactOptional(),
            effective_date: z.iso
              .date()
              .meta({
                description:
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              })
              .exactOptional(),
            fee_waivers: z
              .number()
              .meta({ description: 'Any fee waivers applied to the ETF.' })
              .exactOptional(),
            fiscal_year_end: z
              .string()
              .meta({ description: 'The fiscal year end date for the ETF.' })
              .exactOptional(),
            focus: z
              .string()
              .meta({
                description:
                  'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
              })
              .exactOptional(),
            futures_commission_merchant: z
              .string()
              .meta({ description: 'The futures commission merchant, if applicable.' })
              .exactOptional(),
            geographic_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Geographic exposure breakdown of the ETF.' })
              .exactOptional(),
            inception_date: z.iso
              .date()
              .meta({
                description:
                  'The date when this ETF was first launched and became available for trading.',
              })
              .exactOptional(),
            industry_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Industry exposure breakdown of the ETF.' })
              .exactOptional(),
            industry_group_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Industry group exposure breakdown of the ETF.' })
              .exactOptional(),
            issuer: z
              .string()
              .meta({
                description:
                  'The financial institution or fund company that created and sponsors this ETF.',
              })
              .exactOptional(),
            lead_market_maker: z
              .string()
              .meta({ description: 'The lead market maker for the ETF.' })
              .exactOptional(),
            leverage_style: z
              .string()
              .meta({
                description:
                  "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
              }),
            levered_amount: z
              .number()
              .meta({
                description:
                  'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
              })
              .exactOptional(),
            listing_exchange: z
              .string()
              .meta({ description: 'The primary exchange where the ETF is listed.' })
              .exactOptional(),
            management_classification: z
              .string()
              .meta({
                description:
                  'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
              }),
            management_fee: z
              .number()
              .meta({
                description:
                  "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
              })
              .exactOptional(),
            maturity_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Maturity exposure breakdown for fixed income ETFs.' })
              .exactOptional(),
            net_expenses: z
              .number()
              .meta({ description: 'Net expenses after waivers.' })
              .exactOptional(),
            num_holdings: z
              .number()
              .meta({ description: 'Number of holdings in the ETF.' })
              .exactOptional(),
            options_available: z
              .int32()
              .meta({ description: 'Availability of options on the ETF.' })
              .exactOptional(),
            options_volume: z
              .number()
              .meta({ description: 'Options trading volume for the ETF.' })
              .exactOptional(),
            other_expenses: z
              .number()
              .meta({ description: 'Other expenses charged by the ETF.' })
              .exactOptional(),
            portfolio_manager: z
              .string()
              .meta({ description: 'The portfolio manager of the ETF.' })
              .exactOptional(),
            primary_benchmark: z
              .string()
              .meta({
                description:
                  'The main index or benchmark that this ETF is designed to track or replicate.',
              })
              .exactOptional(),
            processed_date: z.iso
              .date()
              .meta({
                description: 'The date showing when ETF Global received and processed the data.',
              })
              .exactOptional(),
            product_type: z
              .string()
              .meta({
                description:
                  "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
              }),
            put_call_ratio: z
              .number()
              .meta({ description: 'Put/call ratio for options on the ETF.' })
              .exactOptional(),
            put_volume: z.number().meta({ description: 'Put options volume.' }).exactOptional(),
            region: z
              .string()
              .meta({
                description:
                  'The geographic region or area of the world where the ETF concentrates its investments.',
              })
              .exactOptional(),
            sector_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Sector exposure breakdown of the ETF.' })
              .exactOptional(),
            short_interest: z
              .number()
              .meta({ description: 'Short interest in the ETF.' })
              .exactOptional(),
            subadvisor: z
              .string()
              .meta({ description: 'The subadvisor of the ETF, if applicable.' })
              .exactOptional(),
            subindustry_exposure: z
              .array(z.object({ key: z.string(), value: z.number() }))
              .meta({ description: 'Sub-industry exposure breakdown of the ETF.' })
              .exactOptional(),
            tax_classification: z
              .string()
              .meta({
                description:
                  'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
              })
              .exactOptional(),
            total_expenses: z
              .number()
              .meta({
                description:
                  'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
              })
              .exactOptional(),
            transfer_agent: z
              .string()
              .meta({ description: 'The transfer agent for the ETF.' })
              .exactOptional(),
            trustee: z.string().meta({ description: 'The trustee of the ETF.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtfGlobalV1Taxonomies = os
  .route({
    method: 'GET',
    path: '/etf-global/v1/taxonomies',
    tags: ['etfglobal'],
    description:
      'ETF Global taxonomy data containing detailed classification and categorization information for ETFs including investment strategy, methodology, and structural characteristics.',
    successDescription: 'A list of results.',
  })
  .input(
    z.object({
      processed_date: z.string().exactOptional(),
      'processed_date.gt': z.string().exactOptional(),
      'processed_date.gte': z.string().exactOptional(),
      'processed_date.lt': z.string().exactOptional(),
      'processed_date.lte': z.string().exactOptional(),
      effective_date: z.string().exactOptional(),
      'effective_date.gt': z.string().exactOptional(),
      'effective_date.gte': z.string().exactOptional(),
      'effective_date.lt': z.string().exactOptional(),
      'effective_date.lte': z.string().exactOptional(),
      composite_ticker: z.string().exactOptional(),
      'composite_ticker.any_of': z.string().exactOptional(),
      'composite_ticker.gt': z.string().exactOptional(),
      'composite_ticker.gte': z.string().exactOptional(),
      'composite_ticker.lt': z.string().exactOptional(),
      'composite_ticker.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('composite_ticker.asc').exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            asset_class: z
              .string()
              .meta({
                description:
                  'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
              })
              .exactOptional(),
            category: z
              .string()
              .meta({
                description:
                  "The broad investment category that describes the ETF's investment focus and strategy.",
              })
              .exactOptional(),
            composite_ticker: z
              .string()
              .meta({
                description:
                  'The stock ticker symbol used to identify this ETF product on exchanges.',
              })
              .exactOptional(),
            country: z
              .string()
              .meta({ description: 'The specific country focus of the ETF, if applicable.' })
              .exactOptional(),
            credit_quality_rating: z
              .string()
              .meta({ description: 'Credit quality rating for fixed income ETFs.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The official name and description of the ETF product.' })
              .exactOptional(),
            development_class: z
              .string()
              .meta({
                description:
                  'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
              })
              .exactOptional(),
            duration: z
              .string()
              .meta({ description: 'The duration characteristics for fixed income ETFs.' })
              .exactOptional(),
            effective_date: z.iso
              .date()
              .meta({
                description:
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              })
              .exactOptional(),
            esg: z
              .string()
              .meta({ description: 'Environmental, Social, and Governance characteristics.' })
              .exactOptional(),
            exposure_mechanism: z
              .string()
              .meta({ description: 'The mechanism used to achieve exposure.' })
              .exactOptional(),
            factor: z
              .string()
              .meta({ description: 'Factor exposure characteristics of the ETF.' })
              .exactOptional(),
            focus: z
              .string()
              .meta({
                description:
                  'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
              })
              .exactOptional(),
            hedge_reset: z
              .string()
              .meta({ description: 'The frequency of hedge reset, if applicable.' })
              .exactOptional(),
            holdings_disclosure_frequency: z
              .string()
              .meta({ description: 'How frequently holdings are disclosed.' })
              .exactOptional(),
            inception_date: z.iso
              .date()
              .meta({
                description:
                  'The date when this ETF was first launched and became available for trading.',
              })
              .exactOptional(),
            isin: z
              .string()
              .meta({
                description:
                  'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
              })
              .exactOptional(),
            issuer: z
              .string()
              .meta({
                description:
                  'The financial institution or fund company that created and sponsors this ETF.',
              })
              .exactOptional(),
            leverage_reset: z
              .string()
              .meta({ description: 'The frequency of leverage reset, if applicable.' })
              .exactOptional(),
            leverage_style: z
              .string()
              .meta({
                description:
                  "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
              }),
            levered_amount: z
              .number()
              .meta({
                description:
                  'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
              })
              .exactOptional(),
            management_classification: z
              .string()
              .meta({
                description:
                  'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
              }),
            management_style: z
              .string()
              .meta({
                description:
                  'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
              })
              .exactOptional(),
            maturity: z
              .string()
              .meta({ description: 'The maturity profile for fixed income ETFs.' })
              .exactOptional(),
            objective: z
              .string()
              .meta({ description: 'The primary investment objective of the ETF.' })
              .exactOptional(),
            primary_benchmark: z
              .string()
              .meta({
                description:
                  'The main index or benchmark that this ETF is designed to track or replicate.',
              })
              .exactOptional(),
            processed_date: z.iso
              .date()
              .meta({
                description: 'The date showing when ETF Global received and processed the data.',
              })
              .exactOptional(),
            product_type: z
              .string()
              .meta({
                description:
                  "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
              }),
            rebalance_frequency: z
              .string()
              .meta({ description: 'How frequently the ETF rebalances its holdings.' })
              .exactOptional(),
            reconstitution_frequency: z
              .string()
              .meta({ description: 'How frequently the index is reconstituted.' })
              .exactOptional(),
            region: z
              .string()
              .meta({
                description:
                  'The geographic region or area of the world where the ETF concentrates its investments.',
              })
              .exactOptional(),
            secondary_objective: z
              .string()
              .meta({ description: 'The secondary investment objective, if applicable.' })
              .exactOptional(),
            selection_methodology: z
              .string()
              .meta({ description: 'The methodology used to select securities.' })
              .exactOptional(),
            selection_universe: z
              .string()
              .meta({ description: 'The universe from which securities are selected.' })
              .exactOptional(),
            strategic_focus: z
              .string()
              .meta({ description: 'The strategic investment focus of the ETF.' })
              .exactOptional(),
            targeted_focus: z
              .string()
              .meta({ description: 'The targeted investment focus of the ETF.' })
              .exactOptional(),
            tax_classification: z
              .string()
              .meta({
                description:
                  'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
              })
              .exactOptional(),
            us_code: z
              .string()
              .meta({
                description: 'A unique identifier code that identifies this ETF in US markets.',
              })
              .exactOptional(),
            weighting_methodology: z
              .string()
              .meta({ description: 'The methodology used to weight holdings.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
