import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBenzingaV1AnalystInsights = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/analyst-insights',
    tags: ['benzinga'],
    description:
      'A comprehensive database of financial analyst insights and ratings for various publicly traded companies, capturing detailed information about analyst recommendations and price targets.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'date?': type('string'),
      'date.any_of?': type('string'),
      'date.gt?': type('string'),
      'date.gte?': type('string'),
      'date.lt?': type('string'),
      'date.lte?': type('string'),
      'ticker?': type('string'),
      'ticker.any_of?': type('string'),
      'ticker.gt?': type('string'),
      'ticker.gte?': type('string'),
      'ticker.lt?': type('string'),
      'ticker.lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated.gt?': type('string'),
      'last_updated.gte?': type('string'),
      'last_updated.lt?': type('string'),
      'last_updated.lte?': type('string'),
      'firm?': type('string'),
      'firm.any_of?': type('string'),
      'firm.gt?': type('string'),
      'firm.gte?': type('string'),
      'firm.lt?': type('string'),
      'firm.lte?': type('string'),
      'rating_action?': type('string'),
      'rating_action.any_of?': type('string'),
      'rating_action.gt?': type('string'),
      'rating_action.gte?': type('string'),
      'rating_action.lt?': type('string'),
      'rating_action.lte?': type('string'),
      'benzinga_firm_id?': type('string'),
      'benzinga_firm_id.any_of?': type('string'),
      'benzinga_firm_id.gt?': type('string'),
      'benzinga_firm_id.gte?': type('string'),
      'benzinga_firm_id.lt?': type('string'),
      'benzinga_firm_id.lte?': type('string'),
      'benzinga_rating_id?': type('string'),
      'benzinga_rating_id.any_of?': type('string'),
      'benzinga_rating_id.gt?': type('string'),
      'benzinga_rating_id.gte?': type('string'),
      'benzinga_rating_id.lt?': type('string'),
      'benzinga_rating_id.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          'benzinga_firm_id?': type('string').describe(
            'The identifier used by Benzinga for the firm record.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'benzinga_rating_id?': type('string').describe(
            'The identifier used by Benzinga for the rating record.',
          ),
          'company_name?': type('string').describe('The name of the company being rated.'),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
          ),
          'firm?': type('string').describe(
            'The name of the research firm or investment bank issuing the rating.',
          ),
          'insight?': type('string').describe(
            'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
          ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
          ),
          'price_target?': type('number').describe('The current price target set by the analyst.'),
          'rating?': type('string').describe('The current rating set by the analyst.'),
          'rating_action?': type('string').describe(
            "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
          ),
          'ticker?': type('string').describe('The stock symbol of the company being rated.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1Analysts = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/analysts',
    tags: ['benzinga'],
    description:
      'A comprehensive database of financial analysts, containing detailed performance metrics and identification information for individual analysts across various financial firms.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'benzinga_id?': type('string'),
      'benzinga_id.any_of?': type('string'),
      'benzinga_id.gt?': type('string'),
      'benzinga_id.gte?': type('string'),
      'benzinga_id.lt?': type('string'),
      'benzinga_id.lte?': type('string'),
      'benzinga_firm_id?': type('string'),
      'benzinga_firm_id.any_of?': type('string'),
      'benzinga_firm_id.gt?': type('string'),
      'benzinga_firm_id.gte?': type('string'),
      'benzinga_firm_id.lt?': type('string'),
      'benzinga_firm_id.lte?': type('string'),
      'firm_name?': type('string'),
      'firm_name.any_of?': type('string'),
      'firm_name.gt?': type('string'),
      'firm_name.gte?': type('string'),
      'firm_name.lt?': type('string'),
      'firm_name.lte?': type('string'),
      'full_name?': type('string'),
      'full_name.any_of?': type('string'),
      'full_name.gt?': type('string'),
      'full_name.gte?': type('string'),
      'full_name.lt?': type('string'),
      'full_name.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          'benzinga_firm_id?': type('string').describe(
            'The unique identifier assigned by Benzinga to the research firm or investment bank.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'firm_name?': type('string').describe(
            'The name of the research firm or investment bank issuing the ratings.',
          ),
          'full_name?': type('string').describe(
            'The full name of the analyst associated with the ratings.',
          ),
          'last_updated?': type('string').describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
          ),
          'overall_avg_return?': type('number').describe(
            'The average percent price difference per rating since the date of recommendation.',
          ),
          'overall_avg_return_percentile?': type('number').describe(
            "The analyst's percentile rank based on average return, relative to other analysts.",
          ),
          'overall_success_rate?': type('number').describe(
            'The percentage of gain/loss ratings that resulted in a gain overall.',
          ),
          'smart_score?': type('number').describe(
            'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
          ),
          'total_ratings?': type('number').describe(
            'The total number of ratings issued by the analyst included in the performance calculation.',
          ),
          'total_ratings_percentile?': type('number').describe(
            "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1BullsBearsSay = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/bulls-bears-say',
    tags: ['benzinga'],
    description:
      'A comprehensive database of analyst bull and bear case summaries for publicly traded companies, providing concise summaries of both bullish and bearish investment arguments to help investors see both sides of the story before making investment decisions.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'ticker?': type('string'),
      'ticker.any_of?': type('string'),
      'ticker.gt?': type('string'),
      'ticker.gte?': type('string'),
      'ticker.lt?': type('string'),
      'ticker.lte?': type('string'),
      'benzinga_id?': type('string'),
      'benzinga_id.any_of?': type('string'),
      'benzinga_id.gt?': type('string'),
      'benzinga_id.gte?': type('string'),
      'benzinga_id.lt?': type('string'),
      'benzinga_id.lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated.gt?': type('string'),
      'last_updated.gte?': type('string'),
      'last_updated.lt?': type('string'),
      'last_updated.lte?': type('string'),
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
          'bear_case?': type('string').describe(
            'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
          ),
          'benzinga_id?': type('string').describe(
            'The unique identifier used by Benzinga for this bull/bear case record.',
          ),
          'bull_case?': type('string').describe(
            'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
          ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
          ),
          'ticker?': type('string').describe(
            'The stock ticker symbol for the company associated with the bull and bear case summaries.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1ConsensusRatingsTicker = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/consensus-ratings/{ticker}',
    tags: ['benzinga'],
    description:
      'A comprehensive financial consensus ratings table that aggregates analyst recommendations and price targets for individual stock tickers, capturing detailed rating breakdowns and statistical insights.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      ticker: type('string'),
      'date?': type('string'),
      'date.any_of?': type('string'),
      'date.gt?': type('string'),
      'date.gte?': type('string'),
      'date.lt?': type('string'),
      'date.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          buy_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Buy' ratings from contributing analysts."),
          'consensus_price_target?': type('number').describe(
            'The average price target across all analysts, rounded to 2 decimal places.',
          ),
          'consensus_rating?': type('string').describe(
            "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
          ),
          'consensus_rating_value?': type('number').describe(
            'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
          ),
          'high_price_target?': type('number').describe(
            'The highest price target among all contributing analysts.',
          ),
          hold_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Hold' ratings from contributing analysts."),
          'low_price_target?': type('number').describe(
            'The lowest price target among all contributing analysts.',
          ),
          price_target_contributors: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of unique analysts contributing price targets.'),
          ratings_contributors: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The number of unique analysts contributing to the overall ratings consensus.',
            ),
          sell_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Sell' ratings from contributing analysts."),
          strong_buy_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Strong Buy' ratings from contributing analysts."),
          strong_sell_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Strong Sell' ratings from contributing analysts."),
          'ticker?': type('string').describe('The requested ticker.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1Earnings = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/earnings',
    tags: ['benzinga'],
    description:
      'This table contains earnings data from Benzinga, tracking both actual and estimated financial metrics for publicly traded companies. It includes EPS and revenue figures with surprise calculations, along with metadata like fiscal periods, company identifiers, and reporting timestamps.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'date?': type('string'),
      'date.any_of?': type('string'),
      'date.gt?': type('string'),
      'date.gte?': type('string'),
      'date.lt?': type('string'),
      'date.lte?': type('string'),
      'ticker?': type('string'),
      'ticker.any_of?': type('string'),
      'ticker.gt?': type('string'),
      'ticker.gte?': type('string'),
      'ticker.lt?': type('string'),
      'ticker.lte?': type('string'),
      'importance?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.any_of?': type('string'),
      'importance.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'last_updated.any_of?': type('string'),
      'last_updated.gt?': type('string'),
      'last_updated.gte?': type('string'),
      'last_updated.lt?': type('string'),
      'last_updated.lte?': type('string'),
      'date_status?': type('string'),
      'date_status.any_of?': type('string'),
      'date_status.gt?': type('string'),
      'date_status.gte?': type('string'),
      'date_status.lt?': type('string'),
      'date_status.lte?': type('string'),
      'eps_surprise_percent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.any_of?': type('string'),
      'eps_surprise_percent.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.any_of?': type('string'),
      'revenue_surprise_percent.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.any_of?': type('string'),
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_period?': type('string'),
      'fiscal_period.any_of?': type('string'),
      'fiscal_period.gt?': type('string'),
      'fiscal_period.gte?': type('string'),
      'fiscal_period.lt?': type('string'),
      'fiscal_period.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          'actual_eps?': type('number').describe(
            'The actual earnings per share (EPS) reported by the company for the given period.',
          ),
          'actual_revenue?': type('number').describe(
            'The actual revenue reported by the company for the given fiscal period.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'company_name?': type('string').describe('The name of the company releasing earnings.'),
          'currency?': type('string').describe(
            'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
          ),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
          ),
          'date_status?': type('string').describe(
            'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
          ),
          'eps_method?': type('string').describe(
            'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
          ),
          'eps_surprise?': type('number').describe(
            'The difference between the actual and estimated EPS.',
          ),
          'eps_surprise_percent?': type('number').describe(
            'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
          ),
          'estimated_eps?': type('number').describe(
            'The analyst consensus estimate for earnings per share (EPS) for the given period.',
          ),
          'estimated_revenue?': type('number').describe(
            "The analyst consensus estimate for the company's revenue in the given period.",
          ),
          'fiscal_period?': type('string').describe(
            'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
          ),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal year in which the earnings period falls.'),
          'importance?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
            ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
          ),
          'notes?': type('string').describe(
            'Additional context, commentary, or clarifying notes related to the earnings event.',
          ),
          'previous_eps?': type('number').describe(
            "The company's reported earnings per share (EPS) for the previous comparable period.",
          ),
          'previous_revenue?': type('number').describe(
            "The company's revenue for the previous comparable fiscal period.",
          ),
          'revenue_method?': type('string').describe(
            'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
          ),
          'revenue_surprise?': type('number').describe(
            'The difference between the actual and estimated revenue.',
          ),
          'revenue_surprise_percent?': type('number').describe(
            'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
          ),
          'ticker?': type('string').describe('The stock symbol of the company reporting earnings.'),
          'time?': type('string').describe(
            'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1Firms = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/firms',
    tags: ['benzinga'],
    description:
      'A comprehensive database of financial firms, tracking unique identifiers, names, and basic metadata for various financial institutions and research firms.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'benzinga_id?': type('string'),
      'benzinga_id.any_of?': type('string'),
      'benzinga_id.gt?': type('string'),
      'benzinga_id.gte?': type('string'),
      'benzinga_id.lt?': type('string'),
      'benzinga_id.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'currency?': type('string').describe(
            'Primary currency used by the financial firm, with some entries having null values.',
          ),
          'last_updated?': type('string').describe(
            "Timestamp indicating when the firm's information was last modified or verified in the database.",
          ),
          'name?': type('string').describe(
            'The name of a research firm or investment bank which issues ratings.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1Guidance = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/guidance',
    tags: ['benzinga'],
    description:
      'A comprehensive database of financial guidance and earnings estimates for various companies, capturing key metrics related to earnings per share (EPS) and revenue projections across different fiscal periods.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'date?': type('string'),
      'date.any_of?': type('string'),
      'date.gt?': type('string'),
      'date.gte?': type('string'),
      'date.lt?': type('string'),
      'date.lte?': type('string'),
      'ticker?': type('string'),
      'ticker.any_of?': type('string'),
      'ticker.gt?': type('string'),
      'ticker.gte?': type('string'),
      'ticker.lt?': type('string'),
      'ticker.lte?': type('string'),
      'positioning?': type('string'),
      'positioning.any_of?': type('string'),
      'positioning.gt?': type('string'),
      'positioning.gte?': type('string'),
      'positioning.lt?': type('string'),
      'positioning.lte?': type('string'),
      'importance?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.any_of?': type('string'),
      'importance.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'last_updated.any_of?': type('string'),
      'last_updated.gt?': type('string'),
      'last_updated.gte?': type('string'),
      'last_updated.lt?': type('string'),
      'last_updated.lte?': type('string'),
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.any_of?': type('string'),
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_period?': type('string'),
      'fiscal_period.any_of?': type('string'),
      'fiscal_period.gt?': type('string'),
      'fiscal_period.gte?': type('string'),
      'fiscal_period.lt?': type('string'),
      'fiscal_period.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          'benzinga_id?': type('string').describe(
            'A unique identifier assigned by Benzinga to the guidance record.',
          ),
          'company_name?': type('string').describe('The name of the company issuing guidance.'),
          'currency?': type('string').describe(
            'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
          ),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
          ),
          'eps_method?': type('string').describe(
            'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
          ),
          'estimated_eps_guidance?': type('number').describe(
            "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
          ),
          'estimated_revenue_guidance?': type('number').describe(
            "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
          ),
          'fiscal_period?': type('string').describe(
            'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
          ),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The fiscal year corresponding to the period for which the guidance is issued.',
            ),
          'importance?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
            ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
          ),
          'max_eps_guidance?': type('number').describe(
            'The highest EPS value the company expects for the fiscal period if a range was provided.',
          ),
          'max_revenue_guidance?': type('number').describe(
            'The highest revenue figure the company expects for the fiscal period if a range was provided.',
          ),
          'min_eps_guidance?': type('number').describe(
            'The lowest EPS value the company expects for the fiscal period if a range was provided.',
          ),
          'min_revenue_guidance?': type('number').describe(
            'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
          ),
          'notes?': type('string').describe(
            'Additional descriptive text or commentary provided about the guidance record.',
          ),
          'positioning?': type('string').describe(
            "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
          ),
          'previous_max_eps_guidance?': type('number').describe(
            'The highest EPS value issued in a previous guidance record for the same fiscal period.',
          ),
          'previous_max_revenue_guidance?': type('number').describe(
            'The highest revenue value issued in a previous guidance record for the same fiscal period.',
          ),
          'previous_min_eps_guidance?': type('number').describe(
            'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
          ),
          'previous_min_revenue_guidance?': type('number').describe(
            'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
          ),
          'release_type?': type('string').describe(
            "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
          ),
          'revenue_method?': type('string').describe(
            'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
          ),
          'ticker?': type('string').describe('The stock symbol of the company issuing guidance.'),
          'time?': type('string').describe(
            'The time of day the guidance was announced, in HH:mm:ss format.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV1Ratings = os
  .route({
    method: 'GET',
    path: '/benzinga/v1/ratings',
    tags: ['benzinga'],
    description:
      'This table contains analyst ratings and price target data from investment firms, tracking rating changes (upgrades, downgrades, initiates coverage, etc.) and price target adjustments for publicly traded companies. Each record includes the analyst details, company information, current and previous ratings/targets, and metadata like timestamps and Benzinga identifiers.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'date?': type('string'),
      'date.any_of?': type('string'),
      'date.gt?': type('string'),
      'date.gte?': type('string'),
      'date.lt?': type('string'),
      'date.lte?': type('string'),
      'ticker?': type('string'),
      'ticker.any_of?': type('string'),
      'ticker.gt?': type('string'),
      'ticker.gte?': type('string'),
      'ticker.lt?': type('string'),
      'ticker.lte?': type('string'),
      'importance?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'last_updated.gt?': type('string'),
      'last_updated.gte?': type('string'),
      'last_updated.lt?': type('string'),
      'last_updated.lte?': type('string'),
      'rating_action?': type('string'),
      'rating_action.any_of?': type('string'),
      'rating_action.gt?': type('string'),
      'rating_action.gte?': type('string'),
      'rating_action.lt?': type('string'),
      'rating_action.lte?': type('string'),
      'price_target_action?': type('string'),
      'price_target_action.any_of?': type('string'),
      'price_target_action.gt?': type('string'),
      'price_target_action.gte?': type('string'),
      'price_target_action.lt?': type('string'),
      'price_target_action.lte?': type('string'),
      'benzinga_id?': type('string'),
      'benzinga_id.any_of?': type('string'),
      'benzinga_id.gt?': type('string'),
      'benzinga_id.gte?': type('string'),
      'benzinga_id.lt?': type('string'),
      'benzinga_id.lte?': type('string'),
      'benzinga_analyst_id?': type('string'),
      'benzinga_analyst_id.any_of?': type('string'),
      'benzinga_analyst_id.gt?': type('string'),
      'benzinga_analyst_id.gte?': type('string'),
      'benzinga_analyst_id.lt?': type('string'),
      'benzinga_analyst_id.lte?': type('string'),
      'benzinga_firm_id?': type('string'),
      'benzinga_firm_id.any_of?': type('string'),
      'benzinga_firm_id.gt?': type('string'),
      'benzinga_firm_id.gte?': type('string'),
      'benzinga_firm_id.lt?': type('string'),
      'benzinga_firm_id.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          'adjusted_price_target?': type('number').describe(
            'The current price target adjusted for stock splits and dividends.',
          ),
          'analyst?': type('string').describe(
            'The name of the individual analyst who issued the rating.',
          ),
          'benzinga_analyst_id?': type('string').describe(
            'The identifier used by Benzinga for this analyst.',
          ),
          'benzinga_calendar_url?': type('string').describe(
            'A link to the Benzinga calendar page for this ticker',
          ),
          'benzinga_firm_id?': type('string').describe(
            'The identifier used by Benzinga for this firm.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'benzinga_news_url?': type('string').describe(
            'A link to the Benzinga articles page for this ticker',
          ),
          'company_name?': type('string').describe('The name of the company being rated.'),
          'currency?': type('string').describe(
            'The ISO 4217 currency code in which the price target is denominated.',
          ),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
          ),
          'firm?': type('string').describe(
            'The name of the research firm or investment bank issuing the rating.',
          ),
          'importance?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
            ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
          ),
          'notes?': type('string').describe('Additional context or commentary.'),
          'previous_adjusted_price_target?': type('number').describe(
            'The previous price target adjusted for stock splits and dividends.',
          ),
          'previous_price_target?': type('number').describe(
            'The previous price target set by the analyst.',
          ),
          'previous_rating?': type('string').describe('The previous rating set by the analyst.'),
          'price_percent_change?': type('number').describe(
            'The percentage change in price target if price target and previous price target exists',
          ),
          'price_target?': type('number').describe('The current price target set by the analyst.'),
          'price_target_action?': type('string').describe(
            'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
          ),
          'rating?': type('string').describe('The current rating set by the analyst.'),
          'rating_action?': type('string').describe(
            "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
          ),
          'ticker?': type('string').describe('The stock symbol of the company being rated.'),
          'time?': type('string').describe(
            'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenzingaV2News = os
  .route({
    method: 'GET',
    path: '/benzinga/v2/news',
    tags: ['benzinga'],
    description:
      'A comprehensive news article database from Benzinga, containing detailed information about financial news articles including metadata, content, and associated financial information.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'published?': type('string'),
      'published.gt?': type('string'),
      'published.gte?': type('string'),
      'published.lt?': type('string'),
      'published.lte?': type('string'),
      'channels?': type('string'),
      'channels.all_of?': type('string'),
      'channels.any_of?': type('string'),
      'tags?': type('string'),
      'tags.all_of?': type('string'),
      'tags.any_of?': type('string'),
      'author?': type('string'),
      'author.any_of?': type('string'),
      'author.gt?': type('string'),
      'author.gte?': type('string'),
      'author.lt?': type('string'),
      'author.lte?': type('string'),
      'stocks?': type('string'),
      'stocks.all_of?': type('string'),
      'stocks.any_of?': type('string'),
      'tickers?': type('string'),
      'tickers.all_of?': type('string'),
      'tickers.any_of?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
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
          author: type('string').describe(
            'The name of the journalist or entity that authored the news article.',
          ),
          benzinga_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The identifier used by Benzinga for this record.'),
          'body?': type('string').describe('The full text content of the news article.'),
          'channels?': type('string[]').describe(
            "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
          ),
          'images?': type('string[]').describe('A list of images associated with the article.'),
          last_updated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
          ),
          published: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
          ),
          'tags?': type('string[]').describe(
            'A list of tags that describe the themes or content of the article.',
          ),
          'teaser?': type('string').describe(
            "A short summary or lead-in to the news article's content.",
          ),
          'tickers?': type('string[]').describe(
            'A list of stock or crypto tickers mentioned in the article.',
          ),
          title: type('string').describe('The headline of the news article.'),
          url: type('string').describe('The direct link to the source of the news article.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
