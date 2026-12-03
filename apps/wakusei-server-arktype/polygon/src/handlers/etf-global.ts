import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'composite_ticker?': type('string'),
      'composite_ticker.any_of?': type('string'),
      'composite_ticker.gt?': type('string'),
      'composite_ticker.gte?': type('string'),
      'composite_ticker.lt?': type('string'),
      'composite_ticker.lte?': type('string'),
      'processed_date?': type('string'),
      'processed_date.gt?': type('string'),
      'processed_date.gte?': type('string'),
      'processed_date.lt?': type('string'),
      'processed_date.lte?': type('string'),
      'effective_date?': type('string'),
      'effective_date.gt?': type('string'),
      'effective_date.gte?': type('string'),
      'effective_date.lt?': type('string'),
      'effective_date.lte?': type('string'),
      'risk_total_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_grade?': type('string'),
      'quant_grade.any_of?': type('string'),
      'quant_grade.gt?': type('string'),
      'quant_grade.gte?': type('string'),
      'quant_grade.lt?': type('string'),
      'quant_grade.lte?': type('string'),
      'quant_composite_technical?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF product on exchanges.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          'quant_composite_behavioral?': type('number').describe(
            'Behavioral analysis score measuring investor psychology and market behavior patterns.',
          ),
          'quant_composite_fundamental?': type('number').describe(
            'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
          ),
          'quant_composite_global?': type('number').describe(
            'Overall global theme score combining sector and country analysis for macro investment views.',
          ),
          'quant_composite_quality?': type('number').describe(
            'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
          ),
          'quant_composite_sentiment?': type('number').describe(
            'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
          ),
          'quant_composite_technical?': type('number').describe(
            'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
          ),
          'quant_fundamental_div?': type('number').describe(
            "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
          ),
          'quant_fundamental_pb?': type('number').describe(
            "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
          ),
          'quant_fundamental_pcf?': type('number').describe(
            "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
          ),
          'quant_fundamental_pe?': type('number').describe(
            "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
          ),
          'quant_global_country?': type('number').describe(
            'Quantitative score analyzing global country themes and country-specific market factors.',
          ),
          'quant_global_sector?': type('number').describe(
            'Quantitative score analyzing global sector themes and sector-specific performance factors.',
          ),
          'quant_grade?': type('string').describe(
            "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
          ),
          'quant_quality_diversification?': type('number').describe(
            'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
          ),
          'quant_quality_firm?': type('number').describe(
            "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
          ),
          'quant_quality_liquidity?': type('number').describe(
            'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
          ),
          'quant_sentiment_iv?': type('number').describe(
            'Market sentiment score derived from implied volatility levels in options markets.',
          ),
          'quant_sentiment_pc?': type('number').describe(
            'Market sentiment score derived from put/call option ratios and options activity.',
          ),
          'quant_sentiment_si?': type('number').describe(
            'Market sentiment score based on short interest levels and short selling activity.',
          ),
          'quant_technical_it?': type('number').describe(
            'Intermediate-term technical analysis score evaluating medium-term price trends.',
          ),
          'quant_technical_lt?': type('number').describe(
            'Long-term technical analysis score assessing extended price trend patterns.',
          ),
          'quant_technical_st?': type('number').describe(
            'Short-term technical analysis score based on recent price movements and trading patterns.',
          ),
          'quant_total_score?': type('number').describe(
            "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
          ),
          'reward_score?': type('number').describe(
            "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
          ),
          'risk_country?': type('number').describe(
            "A component score assessing country-specific risks based on the ETF's geographic exposure.",
          ),
          'risk_deviation?': type('number').describe(
            'A component score measuring how much the ETF deviates from expected performance.',
          ),
          'risk_efficiency?': type('number').describe(
            'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
          ),
          'risk_liquidity?': type('number').describe(
            'A component score measuring the liquidity risk and ease of trading the ETF.',
          ),
          'risk_structure?': type('number').describe(
            "A component score evaluating risks related to the ETF's structural design and mechanics.",
          ),
          'risk_total_score?': type('number').describe(
            "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
          ),
          'risk_volatility?': type('number').describe(
            "A component score measuring the volatility risk of the ETF's price movements.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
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
    type({
      'composite_ticker?': type('string'),
      'composite_ticker.any_of?': type('string'),
      'composite_ticker.gt?': type('string'),
      'composite_ticker.gte?': type('string'),
      'composite_ticker.lt?': type('string'),
      'composite_ticker.lte?': type('string'),
      'constituent_ticker?': type('string'),
      'constituent_ticker.any_of?': type('string'),
      'constituent_ticker.gt?': type('string'),
      'constituent_ticker.gte?': type('string'),
      'constituent_ticker.lt?': type('string'),
      'constituent_ticker.lte?': type('string'),
      'effective_date?': type('string'),
      'effective_date.gt?': type('string'),
      'effective_date.gte?': type('string'),
      'effective_date.lt?': type('string'),
      'effective_date.lte?': type('string'),
      'processed_date?': type('string'),
      'processed_date.gt?': type('string'),
      'processed_date.gte?': type('string'),
      'processed_date.lt?': type('string'),
      'processed_date.lte?': type('string'),
      'us_code?': type('string'),
      'us_code.any_of?': type('string'),
      'us_code.gt?': type('string'),
      'us_code.gte?': type('string'),
      'us_code.lt?': type('string'),
      'us_code.lte?': type('string'),
      'isin?': type('string'),
      'isin.any_of?': type('string'),
      'isin.gt?': type('string'),
      'isin.gte?': type('string'),
      'isin.lt?': type('string'),
      'isin.lte?': type('string'),
      'figi?': type('string'),
      'figi.any_of?': type('string'),
      'figi.gt?': type('string'),
      'figi.gte?': type('string'),
      'figi.lt?': type('string'),
      'figi.lte?': type('string'),
      'sedol?': type('string'),
      'sedol.any_of?': type('string'),
      'sedol.gt?': type('string'),
      'sedol.gte?': type('string'),
      'sedol.lt?': type('string'),
      'sedol.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'asset_class?': type('string').describe(
            'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
          ),
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol of the ETF that holds these constituent securities.',
          ),
          'constituent_name?': type('string').describe(
            'The full company or security name of the constituent holding.',
          ),
          constituent_rank: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
            ),
          'constituent_ticker?': type('string').describe(
            'The stock ticker symbol of the individual security held within the ETF.',
          ),
          'country_of_exchange?': type('string').describe(
            'The country where the exchange that lists this constituent security is located.',
          ),
          'currency_traded?': type('string').describe(
            'The local currency in which this constituent security is denominated and traded.',
          ),
          effective_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'exchange?': type('string').describe(
            'The name of the stock exchange where this constituent security is primarily traded.',
          ),
          'figi?': type('string').describe(
            'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
          ),
          'isin?': type('string').describe(
            'The International Securities Identification Number, a global standard for identifying securities.',
          ),
          'market_value?': type('number').describe(
            'The total market value of this constituent position held by the ETF.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          'security_type?': type('string').describe(
            "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
          ),
          'sedol?': type('string').describe(
            'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
          ),
          'shares_held?': type('number').describe(
            'The number of shares of this constituent security that the ETF currently owns.',
          ),
          'us_code?': type('string').describe(
            'A unique identifier code for the constituent security in US markets.',
          ),
          'weight?': type('number').describe(
            "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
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
    type({
      'processed_date?': type('string'),
      'processed_date.gt?': type('string'),
      'processed_date.gte?': type('string'),
      'processed_date.lt?': type('string'),
      'processed_date.lte?': type('string'),
      'effective_date?': type('string'),
      'effective_date.gt?': type('string'),
      'effective_date.gte?': type('string'),
      'effective_date.lt?': type('string'),
      'effective_date.lte?': type('string'),
      'composite_ticker?': type('string'),
      'composite_ticker.any_of?': type('string'),
      'composite_ticker.gt?': type('string'),
      'composite_ticker.gte?': type('string'),
      'composite_ticker.lt?': type('string'),
      'composite_ticker.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF on exchanges.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'fund_flow?': type('number').describe(
            'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
          ),
          'nav?': type('number').describe(
            "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          'shares_outstanding?': type('number').describe(
            'The total number of ETF shares currently issued and outstanding in the market.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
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
    type({
      'processed_date?': type('string'),
      'processed_date.gt?': type('string'),
      'processed_date.gte?': type('string'),
      'processed_date.lt?': type('string'),
      'processed_date.lte?': type('string'),
      'effective_date?': type('string'),
      'effective_date.gt?': type('string'),
      'effective_date.gte?': type('string'),
      'effective_date.lt?': type('string'),
      'effective_date.lte?': type('string'),
      'composite_ticker?': type('string'),
      'composite_ticker.any_of?': type('string'),
      'composite_ticker.gt?': type('string'),
      'composite_ticker.gte?': type('string'),
      'composite_ticker.lt?': type('string'),
      'composite_ticker.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'administrator?': type('string').describe('The administrator of the ETF.'),
          'advisor?': type('string').describe('The investment advisor of the ETF.'),
          'asset_class?': type('string').describe(
            'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
          ),
          'aum?': type('number').describe(
            'The total assets under management, representing the current market value of all assets held by the ETF.',
          ),
          'avg_daily_trading_volume?': type('number').describe(
            'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
          ),
          'bid_ask_spread?': type('number').describe(
            'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
          ),
          'call_volume?': type('number').describe('Call options volume.'),
          'category?': type('string').describe(
            "The broad investment category that describes the ETF's investment focus and strategy.",
          ),
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF product on exchanges.',
          ),
          'coupon_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Coupon exposure breakdown for fixed income ETFs.'),
          'creation_fee?': type('number').describe('The fee for creating new shares of the ETF.'),
          'creation_unit_size?': type('number').describe('The size of creation units for the ETF.'),
          'currency_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Currency exposure breakdown of the ETF.'),
          'custodian?': type('string').describe('The custodian of the ETF assets.'),
          'description?': type('string').describe(
            'The official name and description of the ETF product.',
          ),
          'development_class?': type('string').describe(
            'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
          ),
          'discount_premium?': type('number').describe('Discount or premium to net asset value.'),
          'distribution_frequency?': type('string').describe(
            'How frequently the ETF makes distributions.',
          ),
          'distributor?': type('string').describe('The distributor of the ETF.'),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'fee_waivers?': type('number').describe('Any fee waivers applied to the ETF.'),
          'fiscal_year_end?': type('string').describe('The fiscal year end date for the ETF.'),
          'focus?': type('string').describe(
            'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
          ),
          'futures_commission_merchant?': type('string').describe(
            'The futures commission merchant, if applicable.',
          ),
          'geographic_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Geographic exposure breakdown of the ETF.'),
          'inception_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date when this ETF was first launched and became available for trading.'),
          'industry_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Industry exposure breakdown of the ETF.'),
          'industry_group_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Industry group exposure breakdown of the ETF.'),
          'issuer?': type('string').describe(
            'The financial institution or fund company that created and sponsors this ETF.',
          ),
          'lead_market_maker?': type('string').describe('The lead market maker for the ETF.'),
          leverage_style: type('string').describe(
            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
          ),
          'levered_amount?': type('number').describe(
            'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
          ),
          'listing_exchange?': type('string').describe(
            'The primary exchange where the ETF is listed.',
          ),
          management_classification: type('string').describe(
            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
          ),
          'management_fee?': type('number').describe(
            "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
          ),
          'maturity_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Maturity exposure breakdown for fixed income ETFs.'),
          'net_expenses?': type('number').describe('Net expenses after waivers.'),
          'num_holdings?': type('number').describe('Number of holdings in the ETF.'),
          'options_available?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Availability of options on the ETF.'),
          'options_volume?': type('number').describe('Options trading volume for the ETF.'),
          'other_expenses?': type('number').describe('Other expenses charged by the ETF.'),
          'portfolio_manager?': type('string').describe('The portfolio manager of the ETF.'),
          'primary_benchmark?': type('string').describe(
            'The main index or benchmark that this ETF is designed to track or replicate.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          product_type: type('string').describe(
            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
          ),
          'put_call_ratio?': type('number').describe('Put/call ratio for options on the ETF.'),
          'put_volume?': type('number').describe('Put options volume.'),
          'region?': type('string').describe(
            'The geographic region or area of the world where the ETF concentrates its investments.',
          ),
          'sector_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Sector exposure breakdown of the ETF.'),
          'short_interest?': type('number').describe('Short interest in the ETF.'),
          'subadvisor?': type('string').describe('The subadvisor of the ETF, if applicable.'),
          'subindustry_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Sub-industry exposure breakdown of the ETF.'),
          'tax_classification?': type('string').describe(
            'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
          ),
          'total_expenses?': type('number').describe(
            'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
          ),
          'transfer_agent?': type('string').describe('The transfer agent for the ETF.'),
          'trustee?': type('string').describe('The trustee of the ETF.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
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
    type({
      'processed_date?': type('string'),
      'processed_date.gt?': type('string'),
      'processed_date.gte?': type('string'),
      'processed_date.lt?': type('string'),
      'processed_date.lte?': type('string'),
      'effective_date?': type('string'),
      'effective_date.gt?': type('string'),
      'effective_date.gte?': type('string'),
      'effective_date.lt?': type('string'),
      'effective_date.lte?': type('string'),
      'composite_ticker?': type('string'),
      'composite_ticker.any_of?': type('string'),
      'composite_ticker.gt?': type('string'),
      'composite_ticker.gte?': type('string'),
      'composite_ticker.lt?': type('string'),
      'composite_ticker.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'asset_class?': type('string').describe(
            'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
          ),
          'category?': type('string').describe(
            "The broad investment category that describes the ETF's investment focus and strategy.",
          ),
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF product on exchanges.',
          ),
          'country?': type('string').describe(
            'The specific country focus of the ETF, if applicable.',
          ),
          'credit_quality_rating?': type('string').describe(
            'Credit quality rating for fixed income ETFs.',
          ),
          'description?': type('string').describe(
            'The official name and description of the ETF product.',
          ),
          'development_class?': type('string').describe(
            'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
          ),
          'duration?': type('string').describe(
            'The duration characteristics for fixed income ETFs.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'esg?': type('string').describe('Environmental, Social, and Governance characteristics.'),
          'exposure_mechanism?': type('string').describe('The mechanism used to achieve exposure.'),
          'factor?': type('string').describe('Factor exposure characteristics of the ETF.'),
          'focus?': type('string').describe(
            'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
          ),
          'hedge_reset?': type('string').describe('The frequency of hedge reset, if applicable.'),
          'holdings_disclosure_frequency?': type('string').describe(
            'How frequently holdings are disclosed.',
          ),
          'inception_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date when this ETF was first launched and became available for trading.'),
          'isin?': type('string').describe(
            'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
          ),
          'issuer?': type('string').describe(
            'The financial institution or fund company that created and sponsors this ETF.',
          ),
          'leverage_reset?': type('string').describe(
            'The frequency of leverage reset, if applicable.',
          ),
          leverage_style: type('string').describe(
            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
          ),
          'levered_amount?': type('number').describe(
            'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
          ),
          management_classification: type('string').describe(
            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
          ),
          'management_style?': type('string').describe(
            'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
          ),
          'maturity?': type('string').describe('The maturity profile for fixed income ETFs.'),
          'objective?': type('string').describe('The primary investment objective of the ETF.'),
          'primary_benchmark?': type('string').describe(
            'The main index or benchmark that this ETF is designed to track or replicate.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          product_type: type('string').describe(
            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
          ),
          'rebalance_frequency?': type('string').describe(
            'How frequently the ETF rebalances its holdings.',
          ),
          'reconstitution_frequency?': type('string').describe(
            'How frequently the index is reconstituted.',
          ),
          'region?': type('string').describe(
            'The geographic region or area of the world where the ETF concentrates its investments.',
          ),
          'secondary_objective?': type('string').describe(
            'The secondary investment objective, if applicable.',
          ),
          'selection_methodology?': type('string').describe(
            'The methodology used to select securities.',
          ),
          'selection_universe?': type('string').describe(
            'The universe from which securities are selected.',
          ),
          'strategic_focus?': type('string').describe('The strategic investment focus of the ETF.'),
          'targeted_focus?': type('string').describe('The targeted investment focus of the ETF.'),
          'tax_classification?': type('string').describe(
            'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
          ),
          'us_code?': type('string').describe(
            'A unique identifier code that identifies this ETF in US markets.',
          ),
          'weighting_methodology?': type('string').describe(
            'The methodology used to weight holdings.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
