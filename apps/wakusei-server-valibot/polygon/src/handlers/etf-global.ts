import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      composite_ticker: v.optional(v.string()),
      'composite_ticker.any_of': v.optional(v.string()),
      'composite_ticker.gt': v.optional(v.string()),
      'composite_ticker.gte': v.optional(v.string()),
      'composite_ticker.lt': v.optional(v.string()),
      'composite_ticker.lte': v.optional(v.string()),
      processed_date: v.optional(v.string()),
      'processed_date.gt': v.optional(v.string()),
      'processed_date.gte': v.optional(v.string()),
      'processed_date.lt': v.optional(v.string()),
      'processed_date.lte': v.optional(v.string()),
      effective_date: v.optional(v.string()),
      'effective_date.gt': v.optional(v.string()),
      'effective_date.gte': v.optional(v.string()),
      'effective_date.lt': v.optional(v.string()),
      'effective_date.lte': v.optional(v.string()),
      risk_total_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'risk_total_score.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'risk_total_score.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'risk_total_score.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'risk_total_score.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      reward_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'reward_score.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'reward_score.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'reward_score.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'reward_score.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_total_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_total_score.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_total_score.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_total_score.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_total_score.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_grade: v.optional(v.string()),
      'quant_grade.any_of': v.optional(v.string()),
      'quant_grade.gt': v.optional(v.string()),
      'quant_grade.gte': v.optional(v.string()),
      'quant_grade.lt': v.optional(v.string()),
      'quant_grade.lte': v.optional(v.string()),
      quant_composite_technical: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_technical.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_technical.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_technical.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_technical.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_composite_sentiment: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_sentiment.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_sentiment.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_sentiment.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_sentiment.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_composite_behavioral: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_behavioral.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_behavioral.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_behavioral.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_behavioral.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_composite_fundamental: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_fundamental.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_fundamental.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_fundamental.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_fundamental.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_composite_global: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_global.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_global.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_global.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_global.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quant_composite_quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_quality.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_quality.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_quality.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quant_composite_quality.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'composite_ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              composite_ticker: v.pipe(
                v.string(),
                v.description(
                  'The stock ticker symbol used to identify this ETF product on exchanges.',
                ),
              ),
              effective_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                ),
              ),
              processed_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date showing when ETF Global received and processed the data.'),
              ),
              quant_composite_behavioral: v.pipe(
                v.number(),
                v.description(
                  'Behavioral analysis score measuring investor psychology and market behavior patterns.',
                ),
              ),
              quant_composite_fundamental: v.pipe(
                v.number(),
                v.description(
                  'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
                ),
              ),
              quant_composite_global: v.pipe(
                v.number(),
                v.description(
                  'Overall global theme score combining sector and country analysis for macro investment views.',
                ),
              ),
              quant_composite_quality: v.pipe(
                v.number(),
                v.description(
                  'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
                ),
              ),
              quant_composite_sentiment: v.pipe(
                v.number(),
                v.description(
                  'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
                ),
              ),
              quant_composite_technical: v.pipe(
                v.number(),
                v.description(
                  'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
                ),
              ),
              quant_fundamental_div: v.pipe(
                v.number(),
                v.description(
                  "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
                ),
              ),
              quant_fundamental_pb: v.pipe(
                v.number(),
                v.description(
                  "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
                ),
              ),
              quant_fundamental_pcf: v.pipe(
                v.number(),
                v.description(
                  "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
                ),
              ),
              quant_fundamental_pe: v.pipe(
                v.number(),
                v.description(
                  "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
                ),
              ),
              quant_global_country: v.pipe(
                v.number(),
                v.description(
                  'Quantitative score analyzing global country themes and country-specific market factors.',
                ),
              ),
              quant_global_sector: v.pipe(
                v.number(),
                v.description(
                  'Quantitative score analyzing global sector themes and sector-specific performance factors.',
                ),
              ),
              quant_grade: v.pipe(
                v.string(),
                v.description(
                  "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
                ),
              ),
              quant_quality_diversification: v.pipe(
                v.number(),
                v.description(
                  'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
                ),
              ),
              quant_quality_firm: v.pipe(
                v.number(),
                v.description(
                  "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
                ),
              ),
              quant_quality_liquidity: v.pipe(
                v.number(),
                v.description(
                  'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
                ),
              ),
              quant_sentiment_iv: v.pipe(
                v.number(),
                v.description(
                  'Market sentiment score derived from implied volatility levels in options markets.',
                ),
              ),
              quant_sentiment_pc: v.pipe(
                v.number(),
                v.description(
                  'Market sentiment score derived from put/call option ratios and options activity.',
                ),
              ),
              quant_sentiment_si: v.pipe(
                v.number(),
                v.description(
                  'Market sentiment score based on short interest levels and short selling activity.',
                ),
              ),
              quant_technical_it: v.pipe(
                v.number(),
                v.description(
                  'Intermediate-term technical analysis score evaluating medium-term price trends.',
                ),
              ),
              quant_technical_lt: v.pipe(
                v.number(),
                v.description(
                  'Long-term technical analysis score assessing extended price trend patterns.',
                ),
              ),
              quant_technical_st: v.pipe(
                v.number(),
                v.description(
                  'Short-term technical analysis score based on recent price movements and trading patterns.',
                ),
              ),
              quant_total_score: v.pipe(
                v.number(),
                v.description(
                  "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
                ),
              ),
              reward_score: v.pipe(
                v.number(),
                v.description(
                  "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
                ),
              ),
              risk_country: v.pipe(
                v.number(),
                v.description(
                  "A component score assessing country-specific risks based on the ETF's geographic exposure.",
                ),
              ),
              risk_deviation: v.pipe(
                v.number(),
                v.description(
                  'A component score measuring how much the ETF deviates from expected performance.',
                ),
              ),
              risk_efficiency: v.pipe(
                v.number(),
                v.description(
                  'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
                ),
              ),
              risk_liquidity: v.pipe(
                v.number(),
                v.description(
                  'A component score measuring the liquidity risk and ease of trading the ETF.',
                ),
              ),
              risk_structure: v.pipe(
                v.number(),
                v.description(
                  "A component score evaluating risks related to the ETF's structural design and mechanics.",
                ),
              ),
              risk_total_score: v.pipe(
                v.number(),
                v.description(
                  "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
                ),
              ),
              risk_volatility: v.pipe(
                v.number(),
                v.description(
                  "A component score measuring the volatility risk of the ETF's price movements.",
                ),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      composite_ticker: v.optional(v.string()),
      'composite_ticker.any_of': v.optional(v.string()),
      'composite_ticker.gt': v.optional(v.string()),
      'composite_ticker.gte': v.optional(v.string()),
      'composite_ticker.lt': v.optional(v.string()),
      'composite_ticker.lte': v.optional(v.string()),
      constituent_ticker: v.optional(v.string()),
      'constituent_ticker.any_of': v.optional(v.string()),
      'constituent_ticker.gt': v.optional(v.string()),
      'constituent_ticker.gte': v.optional(v.string()),
      'constituent_ticker.lt': v.optional(v.string()),
      'constituent_ticker.lte': v.optional(v.string()),
      effective_date: v.optional(v.string()),
      'effective_date.gt': v.optional(v.string()),
      'effective_date.gte': v.optional(v.string()),
      'effective_date.lt': v.optional(v.string()),
      'effective_date.lte': v.optional(v.string()),
      processed_date: v.optional(v.string()),
      'processed_date.gt': v.optional(v.string()),
      'processed_date.gte': v.optional(v.string()),
      'processed_date.lt': v.optional(v.string()),
      'processed_date.lte': v.optional(v.string()),
      us_code: v.optional(v.string()),
      'us_code.any_of': v.optional(v.string()),
      'us_code.gt': v.optional(v.string()),
      'us_code.gte': v.optional(v.string()),
      'us_code.lt': v.optional(v.string()),
      'us_code.lte': v.optional(v.string()),
      isin: v.optional(v.string()),
      'isin.any_of': v.optional(v.string()),
      'isin.gt': v.optional(v.string()),
      'isin.gte': v.optional(v.string()),
      'isin.lt': v.optional(v.string()),
      'isin.lte': v.optional(v.string()),
      figi: v.optional(v.string()),
      'figi.any_of': v.optional(v.string()),
      'figi.gt': v.optional(v.string()),
      'figi.gte': v.optional(v.string()),
      'figi.lt': v.optional(v.string()),
      'figi.lte': v.optional(v.string()),
      sedol: v.optional(v.string()),
      'sedol.any_of': v.optional(v.string()),
      'sedol.gt': v.optional(v.string()),
      'sedol.gte': v.optional(v.string()),
      'sedol.lt': v.optional(v.string()),
      'sedol.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'composite_ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            asset_class: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
                ),
              ),
            ),
            composite_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The stock ticker symbol of the ETF that holds these constituent securities.',
                ),
              ),
            ),
            constituent_name: v.optional(
              v.pipe(
                v.string(),
                v.description('The full company or security name of the constituent holding.'),
              ),
            ),
            constituent_rank: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
              ),
            ),
            constituent_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The stock ticker symbol of the individual security held within the ETF.',
                ),
              ),
            ),
            country_of_exchange: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The country where the exchange that lists this constituent security is located.',
                ),
              ),
            ),
            currency_traded: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The local currency in which this constituent security is denominated and traded.',
                ),
              ),
            ),
            effective_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              ),
            ),
            exchange: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The name of the stock exchange where this constituent security is primarily traded.',
                ),
              ),
            ),
            figi: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
                ),
              ),
            ),
            isin: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The International Securities Identification Number, a global standard for identifying securities.',
                ),
              ),
            ),
            market_value: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The total market value of this constituent position held by the ETF.',
                ),
              ),
            ),
            processed_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date showing when ETF Global received and processed the data.'),
              ),
            ),
            security_type: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
                ),
              ),
            ),
            sedol: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
                ),
              ),
            ),
            shares_held: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The number of shares of this constituent security that the ETF currently owns.',
                ),
              ),
            ),
            us_code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A unique identifier code for the constituent security in US markets.',
                ),
              ),
            ),
            weight: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
                ),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      processed_date: v.optional(v.string()),
      'processed_date.gt': v.optional(v.string()),
      'processed_date.gte': v.optional(v.string()),
      'processed_date.lt': v.optional(v.string()),
      'processed_date.lte': v.optional(v.string()),
      effective_date: v.optional(v.string()),
      'effective_date.gt': v.optional(v.string()),
      'effective_date.gte': v.optional(v.string()),
      'effective_date.lt': v.optional(v.string()),
      'effective_date.lte': v.optional(v.string()),
      composite_ticker: v.optional(v.string()),
      'composite_ticker.any_of': v.optional(v.string()),
      'composite_ticker.gt': v.optional(v.string()),
      'composite_ticker.gte': v.optional(v.string()),
      'composite_ticker.lt': v.optional(v.string()),
      'composite_ticker.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'composite_ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              composite_ticker: v.pipe(
                v.string(),
                v.description('The stock ticker symbol used to identify this ETF on exchanges.'),
              ),
              effective_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                ),
              ),
              fund_flow: v.pipe(
                v.number(),
                v.description(
                  'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
                ),
              ),
              nav: v.pipe(
                v.number(),
                v.description(
                  "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
                ),
              ),
              processed_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date showing when ETF Global received and processed the data.'),
              ),
              shares_outstanding: v.pipe(
                v.number(),
                v.description(
                  'The total number of ETF shares currently issued and outstanding in the market.',
                ),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      processed_date: v.optional(v.string()),
      'processed_date.gt': v.optional(v.string()),
      'processed_date.gte': v.optional(v.string()),
      'processed_date.lt': v.optional(v.string()),
      'processed_date.lte': v.optional(v.string()),
      effective_date: v.optional(v.string()),
      'effective_date.gt': v.optional(v.string()),
      'effective_date.gte': v.optional(v.string()),
      'effective_date.lt': v.optional(v.string()),
      'effective_date.lte': v.optional(v.string()),
      composite_ticker: v.optional(v.string()),
      'composite_ticker.any_of': v.optional(v.string()),
      'composite_ticker.gt': v.optional(v.string()),
      'composite_ticker.gte': v.optional(v.string()),
      'composite_ticker.lt': v.optional(v.string()),
      'composite_ticker.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'composite_ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            administrator: v.optional(
              v.pipe(v.string(), v.description('The administrator of the ETF.')),
            ),
            advisor: v.optional(
              v.pipe(v.string(), v.description('The investment advisor of the ETF.')),
            ),
            asset_class: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                ),
              ),
            ),
            aum: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The total assets under management, representing the current market value of all assets held by the ETF.',
                ),
              ),
            ),
            avg_daily_trading_volume: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
                ),
              ),
            ),
            bid_ask_spread: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
                ),
              ),
            ),
            call_volume: v.optional(v.pipe(v.number(), v.description('Call options volume.'))),
            category: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The broad investment category that describes the ETF's investment focus and strategy.",
                ),
              ),
            ),
            composite_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The stock ticker symbol used to identify this ETF product on exchanges.',
                ),
              ),
            ),
            coupon_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Coupon exposure breakdown for fixed income ETFs.'),
              ),
            ),
            creation_fee: v.optional(
              v.pipe(v.number(), v.description('The fee for creating new shares of the ETF.')),
            ),
            creation_unit_size: v.optional(
              v.pipe(v.number(), v.description('The size of creation units for the ETF.')),
            ),
            currency_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Currency exposure breakdown of the ETF.'),
              ),
            ),
            custodian: v.optional(
              v.pipe(v.string(), v.description('The custodian of the ETF assets.')),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description('The official name and description of the ETF product.'),
              ),
            ),
            development_class: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                ),
              ),
            ),
            discount_premium: v.optional(
              v.pipe(v.number(), v.description('Discount or premium to net asset value.')),
            ),
            distribution_frequency: v.optional(
              v.pipe(v.string(), v.description('How frequently the ETF makes distributions.')),
            ),
            distributor: v.optional(
              v.pipe(v.string(), v.description('The distributor of the ETF.')),
            ),
            effective_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                ),
              ),
            ),
            fee_waivers: v.optional(
              v.pipe(v.number(), v.description('Any fee waivers applied to the ETF.')),
            ),
            fiscal_year_end: v.optional(
              v.pipe(v.string(), v.description('The fiscal year end date for the ETF.')),
            ),
            focus: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                ),
              ),
            ),
            futures_commission_merchant: v.optional(
              v.pipe(v.string(), v.description('The futures commission merchant, if applicable.')),
            ),
            geographic_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Geographic exposure breakdown of the ETF.'),
              ),
            ),
            inception_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The date when this ETF was first launched and became available for trading.',
                ),
              ),
            ),
            industry_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Industry exposure breakdown of the ETF.'),
              ),
            ),
            industry_group_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Industry group exposure breakdown of the ETF.'),
              ),
            ),
            issuer: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The financial institution or fund company that created and sponsors this ETF.',
                ),
              ),
            ),
            lead_market_maker: v.optional(
              v.pipe(v.string(), v.description('The lead market maker for the ETF.')),
            ),
            leverage_style: v.pipe(
              v.string(),
              v.description(
                "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
              ),
            ),
            levered_amount: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                ),
              ),
            ),
            listing_exchange: v.optional(
              v.pipe(v.string(), v.description('The primary exchange where the ETF is listed.')),
            ),
            management_classification: v.pipe(
              v.string(),
              v.description(
                'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
              ),
            ),
            management_fee: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
                ),
              ),
            ),
            maturity_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Maturity exposure breakdown for fixed income ETFs.'),
              ),
            ),
            net_expenses: v.optional(
              v.pipe(v.number(), v.description('Net expenses after waivers.')),
            ),
            num_holdings: v.optional(
              v.pipe(v.number(), v.description('Number of holdings in the ETF.')),
            ),
            options_available: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Availability of options on the ETF.'),
              ),
            ),
            options_volume: v.optional(
              v.pipe(v.number(), v.description('Options trading volume for the ETF.')),
            ),
            other_expenses: v.optional(
              v.pipe(v.number(), v.description('Other expenses charged by the ETF.')),
            ),
            portfolio_manager: v.optional(
              v.pipe(v.string(), v.description('The portfolio manager of the ETF.')),
            ),
            primary_benchmark: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The main index or benchmark that this ETF is designed to track or replicate.',
                ),
              ),
            ),
            processed_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date showing when ETF Global received and processed the data.'),
              ),
            ),
            product_type: v.pipe(
              v.string(),
              v.description(
                "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
              ),
            ),
            put_call_ratio: v.optional(
              v.pipe(v.number(), v.description('Put/call ratio for options on the ETF.')),
            ),
            put_volume: v.optional(v.pipe(v.number(), v.description('Put options volume.'))),
            region: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The geographic region or area of the world where the ETF concentrates its investments.',
                ),
              ),
            ),
            sector_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Sector exposure breakdown of the ETF.'),
              ),
            ),
            short_interest: v.optional(
              v.pipe(v.number(), v.description('Short interest in the ETF.')),
            ),
            subadvisor: v.optional(
              v.pipe(v.string(), v.description('The subadvisor of the ETF, if applicable.')),
            ),
            subindustry_exposure: v.optional(
              v.pipe(
                v.array(v.object({ key: v.string(), value: v.number() })),
                v.description('Sub-industry exposure breakdown of the ETF.'),
              ),
            ),
            tax_classification: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                ),
              ),
            ),
            total_expenses: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
                ),
              ),
            ),
            transfer_agent: v.optional(
              v.pipe(v.string(), v.description('The transfer agent for the ETF.')),
            ),
            trustee: v.optional(v.pipe(v.string(), v.description('The trustee of the ETF.'))),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      processed_date: v.optional(v.string()),
      'processed_date.gt': v.optional(v.string()),
      'processed_date.gte': v.optional(v.string()),
      'processed_date.lt': v.optional(v.string()),
      'processed_date.lte': v.optional(v.string()),
      effective_date: v.optional(v.string()),
      'effective_date.gt': v.optional(v.string()),
      'effective_date.gte': v.optional(v.string()),
      'effective_date.lt': v.optional(v.string()),
      'effective_date.lte': v.optional(v.string()),
      composite_ticker: v.optional(v.string()),
      'composite_ticker.any_of': v.optional(v.string()),
      'composite_ticker.gt': v.optional(v.string()),
      'composite_ticker.gte': v.optional(v.string()),
      'composite_ticker.lt': v.optional(v.string()),
      'composite_ticker.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'composite_ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            asset_class: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                ),
              ),
            ),
            category: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The broad investment category that describes the ETF's investment focus and strategy.",
                ),
              ),
            ),
            composite_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The stock ticker symbol used to identify this ETF product on exchanges.',
                ),
              ),
            ),
            country: v.optional(
              v.pipe(
                v.string(),
                v.description('The specific country focus of the ETF, if applicable.'),
              ),
            ),
            credit_quality_rating: v.optional(
              v.pipe(v.string(), v.description('Credit quality rating for fixed income ETFs.')),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description('The official name and description of the ETF product.'),
              ),
            ),
            development_class: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                ),
              ),
            ),
            duration: v.optional(
              v.pipe(
                v.string(),
                v.description('The duration characteristics for fixed income ETFs.'),
              ),
            ),
            effective_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                ),
              ),
            ),
            esg: v.optional(
              v.pipe(
                v.string(),
                v.description('Environmental, Social, and Governance characteristics.'),
              ),
            ),
            exposure_mechanism: v.optional(
              v.pipe(v.string(), v.description('The mechanism used to achieve exposure.')),
            ),
            factor: v.optional(
              v.pipe(v.string(), v.description('Factor exposure characteristics of the ETF.')),
            ),
            focus: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                ),
              ),
            ),
            hedge_reset: v.optional(
              v.pipe(v.string(), v.description('The frequency of hedge reset, if applicable.')),
            ),
            holdings_disclosure_frequency: v.optional(
              v.pipe(v.string(), v.description('How frequently holdings are disclosed.')),
            ),
            inception_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The date when this ETF was first launched and became available for trading.',
                ),
              ),
            ),
            isin: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
                ),
              ),
            ),
            issuer: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The financial institution or fund company that created and sponsors this ETF.',
                ),
              ),
            ),
            leverage_reset: v.optional(
              v.pipe(v.string(), v.description('The frequency of leverage reset, if applicable.')),
            ),
            leverage_style: v.pipe(
              v.string(),
              v.description(
                "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
              ),
            ),
            levered_amount: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                ),
              ),
            ),
            management_classification: v.pipe(
              v.string(),
              v.description(
                'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
              ),
            ),
            management_style: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
                ),
              ),
            ),
            maturity: v.optional(
              v.pipe(v.string(), v.description('The maturity profile for fixed income ETFs.')),
            ),
            objective: v.optional(
              v.pipe(v.string(), v.description('The primary investment objective of the ETF.')),
            ),
            primary_benchmark: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The main index or benchmark that this ETF is designed to track or replicate.',
                ),
              ),
            ),
            processed_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date showing when ETF Global received and processed the data.'),
              ),
            ),
            product_type: v.pipe(
              v.string(),
              v.description(
                "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
              ),
            ),
            rebalance_frequency: v.optional(
              v.pipe(v.string(), v.description('How frequently the ETF rebalances its holdings.')),
            ),
            reconstitution_frequency: v.optional(
              v.pipe(v.string(), v.description('How frequently the index is reconstituted.')),
            ),
            region: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The geographic region or area of the world where the ETF concentrates its investments.',
                ),
              ),
            ),
            secondary_objective: v.optional(
              v.pipe(
                v.string(),
                v.description('The secondary investment objective, if applicable.'),
              ),
            ),
            selection_methodology: v.optional(
              v.pipe(v.string(), v.description('The methodology used to select securities.')),
            ),
            selection_universe: v.optional(
              v.pipe(v.string(), v.description('The universe from which securities are selected.')),
            ),
            strategic_focus: v.optional(
              v.pipe(v.string(), v.description('The strategic investment focus of the ETF.')),
            ),
            targeted_focus: v.optional(
              v.pipe(v.string(), v.description('The targeted investment focus of the ETF.')),
            ),
            tax_classification: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                ),
              ),
            ),
            us_code: v.optional(
              v.pipe(
                v.string(),
                v.description('A unique identifier code that identifies this ETF in US markets.'),
              ),
            ),
            weighting_methodology: v.optional(
              v.pipe(v.string(), v.description('The methodology used to weight holdings.')),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
