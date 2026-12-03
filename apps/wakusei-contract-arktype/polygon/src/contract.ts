import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getBenzingaV1AnalystInsights: oc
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
            'price_target?': type('number').describe(
              'The current price target set by the analyst.',
            ),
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
    ),
  getBenzingaV1Analysts: oc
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
    ),
  getBenzingaV1BullsBearsSay: oc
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
    ),
  getBenzingaV1ConsensusRatingsTicker: oc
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
    ),
  getBenzingaV1Earnings: oc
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
            'ticker?': type('string').describe(
              'The stock symbol of the company reporting earnings.',
            ),
            'time?': type('string').describe(
              'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getBenzingaV1Firms: oc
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
    ),
  getBenzingaV1Guidance: oc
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
    ),
  getBenzingaV1Ratings: oc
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
            'price_target?': type('number').describe(
              'The current price target set by the analyst.',
            ),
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
    ),
  getBenzingaV2News: oc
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
    ),
  getConsumerSpendingEuV1MerchantAggregates: oc
    .route({
      method: 'GET',
      path: '/consumer-spending/eu/v1/merchant-aggregates',
      tags: ['fable'],
      description:
        'Aggregated consumer transactions from European credit card panels, structured for flexible analysis and faster access to insights. Each row represents daily credit card, debit card, or open banking transactions (7-day lag from transaction date) at a tagged merchant or payment processor, split across Currency, Country, Online/Offline, and Credit/Debit dimensions. Includes ticker (Bloomberg standard) and industry mapping for ~250 US public companies across 6 European countries (UK, DE, FR, IT, ES, AT). Open banking data achieves >85% fill rate at 7 days. User counts provided across 8 and 28-day windows enable custom normalization. NOTE: Individual accounts have a 30-day minimum lag from transaction_date for licensing compliance. Data returned reflects the latest available values, including any corrections from the data provider.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'transaction_date?': type('string'),
        'transaction_date.gt?': type('string'),
        'transaction_date.gte?': type('string'),
        'transaction_date.lt?': type('string'),
        'transaction_date.lte?': type('string'),
        'name?': type('string'),
        'name.any_of?': type('string'),
        'name.gt?': type('string'),
        'name.gte?': type('string'),
        'name.lt?': type('string'),
        'name.lte?': type('string'),
        'user_country?': type("'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'"),
        'user_country.any_of?': type("'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'"),
        'channel?': type("'online' | 'offline' | 'bnpl'"),
        'channel.any_of?': type("'online' | 'offline' | 'bnpl'"),
        'consumer_type?': type("'consumer_credit' | 'consumer_debit' | 'open_banking'"),
        'consumer_type.any_of?': type("'consumer_credit' | 'consumer_debit' | 'open_banking'"),
        'parent_name?': type('string'),
        'parent_name.any_of?': type('string'),
        'parent_name.gt?': type('string'),
        'parent_name.gte?': type('string'),
        'parent_name.lt?': type('string'),
        'parent_name.lte?': type('string'),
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
            'channel?': type('string').describe(
              'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
            ),
            'consumer_type?': type('string').describe(
              'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
            ),
            'eight_day_rolling_category_accounts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
              ),
            'eight_day_rolling_total_accounts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
              ),
            'mcc_group?': type('string').describe(
              'Merchant category code group associated with the merchant or payment processor.',
            ),
            'merchant_industry?': type('string').describe(
              'Industry name based on GICS/BICS/ICB data classification for the merchant.',
            ),
            'merchant_ticker?': type('string').describe(
              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
            ),
            'name?': type('string').describe(
              "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
            ),
            'parent_name?': type('string').describe(
              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
            ),
            'published_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
            ),
            'spend_in_distinct_account_key_count?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
              ),
            'spend_in_spend?': type('number').describe(
              'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
            ),
            'spend_in_transaction_count?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The count of inbound transactions (refunds, returns).'),
            'spend_out_distinct_account_key_count?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
              ),
            'spend_out_spend?': type('number').describe(
              'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
            ),
            'spend_out_transaction_count?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The count of outbound transactions (purchases, payments).'),
            'total_accounts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
              ),
            'total_spend?': type('number').describe(
              'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
            ),
            'total_transactions?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The total count of all transactions (outbound + inbound).'),
            'transaction_currency?': type('string').describe(
              'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The calendar date when the consumer transactions occurred.'),
            'twenty_eight_day_rolling_category_accounts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
              ),
            'twenty_eight_day_rolling_total_accounts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
              ),
            'type?': type('string').describe(
              "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
            ),
            user_country: type('string').describe(
              "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getConsumerSpendingEuV1MerchantHierarchy: oc
    .route({
      method: 'GET',
      path: '/consumer-spending/eu/v1/merchant-hierarchy',
      tags: ['fable'],
      description:
        "Reference data mapping merchants to parent companies, tickers, sectors, and industries across Fable's European consumer transaction panel. Each row represents a single merchant with its corporate hierarchy and classification metadata. Weekly snapshots contain ~3,500 merchants covering ~250 US public companies. Use lookup_name to join with the name field from the merchant-aggregates endpoint, filtering by active_from and active_to to match a specific transaction_date (e.g., active_from.lte=2025-06-15&active_to.gte=2025-06-15).",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'lookup_name?': type('string'),
        'lookup_name.any_of?': type('string'),
        'lookup_name.gt?': type('string'),
        'lookup_name.gte?': type('string'),
        'lookup_name.lt?': type('string'),
        'lookup_name.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'listing_status?': type("'public' | 'private'"),
        'listing_status.any_of?': type("'public' | 'private'"),
        'active_from?': type('string'),
        'active_from.gt?': type('string'),
        'active_from.gte?': type('string'),
        'active_from.lt?': type('string'),
        'active_from.lte?': type('string'),
        'active_to?': type('string'),
        'active_to.gt?': type('string'),
        'active_to.gte?': type('string'),
        'active_to.lt?': type('string'),
        'active_to.lte?': type('string'),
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
            'active_from?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
            ),
            'active_to?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
            ),
            'category?': type('string').describe(
              "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
            ),
            'grandparent_name?': type('string').describe(
              "Merchant's grandparent business name (Title Case).",
            ),
            'grandparent_ticker?': type('string').describe(
              "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
            ),
            'great_grandparent_name?': type('string').describe(
              "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
            ),
            'great_grandparent_ticker?': type('string').describe(
              "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
            ),
            'industry?': type('string').describe(
              'Industry classification based on GICS/BICS/ICB standards.',
            ),
            'industry_group?': type('string').describe(
              'Industry group classification based on GICS/BICS/ICB standards.',
            ),
            listing_status: type('string').describe(
              'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
            ),
            'lookup_name?': type('string').describe(
              "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
            ),
            'normalized_name?': type('string').describe(
              "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
            ),
            'parent_name?': type('string').describe(
              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
            ),
            'parent_ticker?': type('string').describe(
              "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
            ),
            'sector?': type('string').describe(
              'Sector classification based on GICS/BICS/ICB standards.',
            ),
            'sub_industry?': type('string').describe(
              'Sub-industry classification based on GICS/BICS/ICB standards.',
            ),
            'ticker?': type('string').describe(
              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getCryptoV1Exchanges: oc
    .route({
      method: 'GET',
      path: '/crypto/v1/exchanges',
      tags: ['global_crypto'],
      description:
        'Global cryptocurrency exchanges and digital asset trading platforms, including major centralized exchanges (Coinbase, Binance, Bitfinex, etc.) that facilitate trading of cryptocurrencies and digital tokens worldwide.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            id: type('string').describe(
              'Numeric identifier for the cryptocurrency exchange or trading platform.',
            ),
            name: type('string').describe(
              'Full official name of the cryptocurrency exchange or digital asset trading platform.',
            ),
            type: type('string').describe(
              "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
            ),
            'url?': type('string').describe('Official website URL of the cryptocurrency exchange.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getEtfGlobalV1Analytics: oc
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
    ),
  getEtfGlobalV1Constituents: oc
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
    ),
  getEtfGlobalV1FundFlows: oc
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
    ),
  getEtfGlobalV1Profiles: oc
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
            'creation_unit_size?': type('number').describe(
              'The size of creation units for the ETF.',
            ),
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
            ).describe(
              'The date when this ETF was first launched and became available for trading.',
            ),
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
    ),
  getEtfGlobalV1Taxonomies: oc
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
            'esg?': type('string').describe(
              'Environmental, Social, and Governance characteristics.',
            ),
            'exposure_mechanism?': type('string').describe(
              'The mechanism used to achieve exposure.',
            ),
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
            ).describe(
              'The date when this ETF was first launched and became available for trading.',
            ),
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
            'strategic_focus?': type('string').describe(
              'The strategic investment focus of the ETF.',
            ),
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
    ),
  getFedV1FundingConditions: oc
    .route({
      method: 'GET',
      path: '/fed/v1/funding-conditions',
      tags: ['fed'],
      description:
        'Daily U.S. money-market funding conditions from the Federal Reserve and the Federal Reserve Bank of New York, including the Federal Funds Effective Rate, SOFR, OBFR, tri-party general collateral repo rates, Treasury-collateralized overnight reverse repo and repo operation amounts, and commercial paper rates. One row per calendar day; daily federal-funds series generally populate calendar-day rows, while market-rate, volume, and commercial-paper series are generally published on business days and may be null on weekends or holidays.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'date?': type('string'),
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
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Calendar date of the observation (YYYY-MM-DD).'),
            'effective_fed_funds_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
              ),
            'effective_fed_funds_volume?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
              ),
            'fed_funds_target_lower?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
              ),
            'fed_funds_target_upper?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
              ),
            'fed_overnight_repo_treasury_amount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
              ),
            'fed_overnight_reverse_repo_treasury_amount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
              ),
            'financial_commercial_paper_90d_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
              ),
            'interest_on_reserve_balances?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
              ),
            'nonfinancial_commercial_paper_90d_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
              ),
            'obfr_25th_percentile?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
              ),
            'obfr_75th_percentile?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
              ),
            'obfr_volume?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
              ),
            'overnight_bank_funding_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
              ),
            'secured_overnight_financing_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
              ),
            'sofr_25th_percentile?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
              ),
            'sofr_75th_percentile?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
              ),
            'sofr_volume?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
              ),
            'tgcr_25th_percentile?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
              ),
            'tgcr_75th_percentile?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
              ),
            'tri_party_general_collateral_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
              ),
            'tri_party_general_collateral_volume?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFedV1Inflation: oc
    .route({
      method: 'GET',
      path: '/fed/v1/inflation',
      tags: ['fed'],
      description:
        'A table tracking inflation and price indices, including Consumer Price Index (CPI) and Personal Consumption Expenditures (PCE) metrics over time.',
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
            'cpi?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
              ),
            'cpi_core?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
              ),
            'cpi_year_over_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
              ),
            'date?': type('string').describe('Calendar date of the observation (YYYY‑MM‑DD).'),
            'pce?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
              ),
            'pce_core?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
              ),
            'pce_spending?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFedV1InflationExpectations: oc
    .route({
      method: 'GET',
      path: '/fed/v1/inflation-expectations',
      tags: ['fed'],
      description:
        'A table tracking inflation expectations from both market-based and economic model perspectives across different time horizons.',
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
            'date?': type('string').describe('Calendar date of the observation (YYYY‑MM‑DD).'),
            'forward_years_5_to_10?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
              ),
            'market_10_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
              ),
            'market_5_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
              ),
            'model_10_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
              ),
            'model_1_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
              ),
            'model_30_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
              ),
            'model_5_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFedV1LaborMarket: oc
    .route({
      method: 'GET',
      path: '/fed/v1/labor-market',
      tags: ['fed'],
      description:
        'Labor market indicators from the Federal Reserve, including unemployment rate, labor force participation, average hourly earnings, and job openings data.',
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
            'avg_hourly_earnings?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
              ),
            'date?': type('string').describe('Calendar date of the observation (YYYY-MM-DD).'),
            'job_openings?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Total nonfarm job openings in thousands (JTSJOL series from FRED).'),
            'labor_force_participation_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
              ),
            'unemployment_rate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFedV1TreasuryYields: oc
    .route({
      method: 'GET',
      path: '/fed/v1/treasury-yields',
      tags: ['fed'],
      description:
        'A record of U.S. Treasury bond yields across various maturity periods, tracking historical interest rates from short-term to long-term government securities.',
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
            'date?': type('string').describe(
              'Calendar date of the yield observation (YYYY-MM-DD).',
            ),
            'yield_10_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_1_month?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_1_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_20_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_2_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_30_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_3_month?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_3_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_5_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_6_month?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
              ),
            'yield_7_year?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getForexV1Exchanges: oc
    .route({
      method: 'GET',
      path: '/forex/v1/exchanges',
      tags: ['global_forex'],
      description:
        'Global foreign exchange (FX) trading venues and market infrastructure, including electronic trading platforms, banks, and other institutions facilitating currency pair trading worldwide.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            id: type('string').describe(
              'Numeric identifier for the forex trading venue or institution.',
            ),
            name: type('string').describe(
              'Full name of the foreign exchange trading venue, platform, or financial institution.',
            ),
            type: type('string').describe(
              "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1AggsTicker: oc
    .route({
      method: 'GET',
      path: '/futures/v1/aggs/{ticker}',
      tags: ['futures:aggregates'],
      summary: 'Aggregates',
      description: 'Get aggregates for a contract in a given time range.',
      successDescription: 'A list of aggregates.',
    })
    .input(
      type({
        ticker: type('string'),
        'resolution?': type('string'),
        'window_start?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'window_start.gte?': type('string'),
        'window_start.gt?': type('string'),
        'window_start.lte?': type('string'),
        'window_start.lt?': type('string'),
        'sort?': type("'window_start.asc' | 'window_start.desc'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe('If present, the URL to the next page of results.'),
        results: type(
          type({
            close: type('number').describe('The last price within the timeframe.'),
            dollar_volume: type('number').describe(
              'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
            ),
            high: type('number').describe('The highest price within the timeframe.'),
            low: type('number').describe('The lowest price within the timeframe.'),
            open: type('number').describe('The opening price within the timeframe.'),
            session_end_date: type('string').describe(
              "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
            ),
            'settlement_price?': type('number').describe(
              'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
            ),
            ticker: type('string').describe('The ticker for the contract.'),
            transactions: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of transactions that occurred within the timeframe.'),
            volume: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of contracts that traded within the timeframe.'),
            window_start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The timestamp of the beginning of the candlestick’s aggregation window.'),
          }),
        ).array(),
        status: type('string').describe('The status of the response.'),
      }),
    ),
  getFuturesV1Contracts: oc
    .route({
      method: 'GET',
      path: '/futures/v1/contracts',
      tags: ['us_futures'],
      summary: 'futures contracts API',
      description:
        'The Contracts API provides a single source for discovering all listed futures contracts and retrieving complete contract specifications. You can query the full contract index with filters for product code, trade dates, active status, and date, returning key attributes such as ticker, first and last trade dates, days to maturity, exchange code, and order quantity limits in paginated form. The same API also returns the full specification for a single contract, including settlement dates, tick sizes, and other trading and risk related fields. Point-in-time lookups allow you to reconstruct the exact contract definition that applied on any given day.\n\nUse Cases: Historical research, trading system integration, portfolio workflows, risk management.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'date?': type('string'),
        'date.gt?': type('string'),
        'date.gte?': type('string'),
        'date.lt?': type('string'),
        'date.lte?': type('string'),
        'product_code?': type('string'),
        'product_code.any_of?': type('string'),
        'product_code.gt?': type('string'),
        'product_code.gte?': type('string'),
        'product_code.lt?': type('string'),
        'product_code.lte?': type('string'),
        'provider_id?': type('string'),
        'provider_product_id?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': type("'single' | 'combo'"),
        'type.any_of?': type("'single' | 'combo'"),
        'first_trade_date?': type('string'),
        'first_trade_date.gt?': type('string'),
        'first_trade_date.gte?': type('string'),
        'first_trade_date.lt?': type('string'),
        'first_trade_date.lte?': type('string'),
        'last_trade_date?': type('string'),
        'last_trade_date.gt?': type('string'),
        'last_trade_date.gte?': type('string'),
        'last_trade_date.lt?': type('string'),
        'last_trade_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            active: type('boolean').describe(
              'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
            ),
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
            ),
            'days_to_maturity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "The number of calendar days between the 'date' and the contract's final settlement date.",
              ),
            'first_trade_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The first day on which the contract was tradeable.'),
            'group_code?': type('string').describe(
              'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
            ),
            'last_trade_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The last day on which the contract was tradeable.'),
            'max_order_quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The maximum order quantity.'),
            'min_order_quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The minimum order quantity.'),
            'name?': type('string').describe('The name of this contract.'),
            'product_code?': type('string').describe("The identifier for the contract's product."),
            'provider_id?': type('string').describe(
              'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
            ),
            'provider_product_id?': type('string').describe(
              'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
            ),
            'settlement_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date on which this contract settles.'),
            'settlement_tick_size?': type('number').describe('The tick size for settlement.'),
            'spread_tick_size?': type('number').describe('The tick size for spreads.'),
            'ticker?': type('string').describe('The ticker for the contract.'),
            'trade_tick_size?': type('number').describe('The tick size for trades.'),
            'trading_venue?': type('string').describe(
              'The trading venue (MIC) for the exchange on which this contract trades.',
            ),
            'type?': type('string').describe(
              "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1Exchanges: oc
    .route({
      method: 'GET',
      path: '/futures/v1/exchanges',
      tags: ['us_futures'],
      description:
        'US futures exchanges and trading venues including major derivatives exchanges (CME, CBOT, NYMEX, COMEX) and other futures market infrastructure for commodity, financial, and other derivative contract trading.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'acronym?': type('string').describe(
              "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
            ),
            id: type('string').describe(
              'Numeric identifier for the futures exchange or trading venue.',
            ),
            locale: type('string').describe(
              'Geographic location code where the exchange operates.',
            ),
            'mic?': type('string').describe(
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
            ),
            name: type('string').describe(
              "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
            ),
            'operating_mic?': type('string').describe(
              'Operating Market Identifier Code for the futures exchange.',
            ),
            type: type('string').describe(
              "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
            ),
            'url?': type('string').describe(
              'Official website URL of the futures exchange organization.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1MarketStatus: oc
    .route({
      method: 'GET',
      path: '/futures/v1/market-status',
      tags: ['us_futures'],
      summary: 'Market Status API',
      description:
        'Retrieve the current market status for a specific product or products. This endpoint returns real-time indicators, such as open, pause, close, for futures products, along with the corresponding exchange and product codes and an evaluation timestamp. This information enables users to monitor operational conditions and adjust their trading strategies accordingly.\n\nUse Cases: Real-time monitoring, algorithm scheduling, UI updates, operational planning.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'product_code?': type('string'),
        'product_code.any_of?': type('string'),
        'product_code.gt?': type('string'),
        'product_code.gte?': type('string'),
        'product_code.lt?': type('string'),
        'product_code.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'market_event?': type('string').describe(
              'The current status of the market for the product.',
            ),
            'name?': type('string').describe('The name of the futures product.'),
            'product_code?': type('string').describe(
              'The product code of the futures contracts for which you want statuses.',
            ),
            'session_end_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The trading date for the current session.'),
            'timestamp?': type('string').describe('The timestamp for the given market event.'),
            'trading_venue?': type('string').describe(
              'The trading venue (MIC) for the exchange on which the corresponding product trades.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1Products: oc
    .route({
      method: 'GET',
      path: '/futures/v1/products',
      tags: ['us_futures'],
      summary: 'Futures Products API',
      description:
        'The Products API is a unified source for discovering all supported futures products and retrieving full product specifications. It returns the complete product universe with product codes, names, exchange identifiers, sector and asset class classifications, product type, settlement method, and pricing and quotation details. You can filter by name, exchange, sector, asset class, product type, or date to capture the product set or product definition that existed at a specific point in time. It also retrieves the full specification for a single product, supporting accurate system configuration, analytics, trading workflows, and historical reconciliation.\n\nUse Cases: Product specification, historical product checks, risk management, trading system integration.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'name?': type('string'),
        'name.any_of?': type('string'),
        'name.gt?': type('string'),
        'name.gte?': type('string'),
        'name.lt?': type('string'),
        'name.lte?': type('string'),
        'product_code?': type('string'),
        'product_code.any_of?': type('string'),
        'product_code.gt?': type('string'),
        'product_code.gte?': type('string'),
        'product_code.lt?': type('string'),
        'product_code.lte?': type('string'),
        'provider_id?': type('string'),
        'date?': type('string'),
        'date.gt?': type('string'),
        'date.gte?': type('string'),
        'date.lt?': type('string'),
        'date.lte?': type('string'),
        'trading_venue?': type('string'),
        'trading_venue.any_of?': type('string'),
        'trading_venue.gt?': type('string'),
        'trading_venue.gte?': type('string'),
        'trading_venue.lt?': type('string'),
        'trading_venue.lte?': type('string'),
        'sector?': type.enumerated(
          'asia',
          'base',
          'biofuels',
          'coal',
          'cross_rates',
          'crude_oil',
          'custom_index',
          'dairy',
          'dj_ubs_ci',
          'electricity',
          'emissions',
          'europe',
          'fertilizer',
          'forestry',
          'grains_and_oilseeds',
          'intl_index',
          'liq_nat_gas_lng',
          'livestock',
          'long_term_gov',
          'long_term_non_gov',
          'majors',
          'minors',
          'nat_gas',
          'nat_gas_liq_petro',
          'precious',
          'refined_products',
          's_and_p_gsci',
          'sel_sector_index',
          'short_term_gov',
          'short_term_non_gov',
          'softs',
          'us',
          'us_index',
          'wet_bulk',
        ),
        'sector.any_of?': type.enumerated(
          'asia',
          'base',
          'biofuels',
          'coal',
          'cross_rates',
          'crude_oil',
          'custom_index',
          'dairy',
          'dj_ubs_ci',
          'electricity',
          'emissions',
          'europe',
          'fertilizer',
          'forestry',
          'grains_and_oilseeds',
          'intl_index',
          'liq_nat_gas_lng',
          'livestock',
          'long_term_gov',
          'long_term_non_gov',
          'majors',
          'minors',
          'nat_gas',
          'nat_gas_liq_petro',
          'precious',
          'refined_products',
          's_and_p_gsci',
          'sel_sector_index',
          'short_term_gov',
          'short_term_non_gov',
          'softs',
          'us',
          'us_index',
          'wet_bulk',
        ),
        'sub_sector?': type.enumerated(
          'asian',
          'canadian',
          'cat',
          'cooling_degree_days',
          'ercot',
          'european',
          'gulf',
          'heating_degree_days',
          'iso_ne',
          'large_cap_index',
          'mid_cap_index',
          'miso',
          'north_american',
          'nyiso',
          'pjm',
          'small_cap_index',
          'west',
          'western_power',
        ),
        'sub_sector.any_of?': type.enumerated(
          'asian',
          'canadian',
          'cat',
          'cooling_degree_days',
          'ercot',
          'european',
          'gulf',
          'heating_degree_days',
          'iso_ne',
          'large_cap_index',
          'mid_cap_index',
          'miso',
          'north_american',
          'nyiso',
          'pjm',
          'small_cap_index',
          'west',
          'western_power',
        ),
        'asset_class?': type("'alt_investment' | 'commodity' | 'financials'"),
        'asset_class.any_of?': type("'alt_investment' | 'commodity' | 'financials'"),
        'asset_sub_class?': type(
          "'agricultural' | 'commodity_index' | 'energy' | 'equity' | 'foreign_exchange' | 'freight' | 'housing' | 'interest_rate' | 'metals' | 'weather'",
        ),
        'asset_sub_class.any_of?': type(
          "'agricultural' | 'commodity_index' | 'energy' | 'equity' | 'foreign_exchange' | 'freight' | 'housing' | 'interest_rate' | 'metals' | 'weather'",
        ),
        'type?': type("'single' | 'combo'"),
        'type.any_of?': type("'single' | 'combo'"),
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
            'asset_class?': type('string').describe(
              'The asset class to which the product belongs.',
            ),
            'asset_sub_class?': type('string').describe(
              'The asset sub-class to which the product belongs.',
            ),
            'clearing_symbol?': type('string').describe(
              "The clearing symbol assigned to this product by the exchange's clearing house.",
            ),
            'clearing_venue?': type('string').describe(
              "The exchange identifier for the clearing house that clears this product's contracts.",
            ),
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
            ),
            'last_updated?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time at which this product was last updated.'),
            'name?': type('string').describe('The full name of the product.'),
            'price_quotation?': type('string').describe('The quoted price for this product.'),
            'product_code?': type('string').describe('The identifier for the product.'),
            'provider_id?': type('string').describe(
              'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
            ),
            'sector?': type('string').describe('The sector to which the product belongs.'),
            'settlement_currency_code?': type('string').describe(
              'The currency in which this product settles.',
            ),
            'settlement_method?': type('string').describe(
              'The method of settlement for this product (Financially Settled or Deliverable).',
            ),
            'settlement_type?': type('string').describe('The type of settlement for this product.'),
            'strategy_type?': type('string').describe(
              'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
            ),
            'sub_sector?': type('string').describe('The sub-sector to which the product belongs.'),
            'trade_currency_code?': type('string').describe(
              "The currency in which this product's contracts trade.",
            ),
            'trading_venue?': type('string').describe(
              "The trading venue (MIC) for the exchange on which this product's contracts trade.",
            ),
            'type?': type('string').describe(
              "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
            ),
            'unit_of_measure?': type('string').describe('The unit of measure for this product.'),
            'unit_of_measure_qty?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The quantity of the unit of measure for this product.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1QuotesTicker: oc
    .route({
      method: 'GET',
      path: '/futures/v1/quotes/{ticker}',
      tags: ['us_futures'],
      description:
        'Retrieve quote data for a specified futures contract ticker. Each record includes the best bid and offer prices, sizes, and timestamps, reflecting the prevailing quote environment at each moment. This endpoint supports detailed analysis of price dynamics and liquidity conditions to inform trading decisions and market research.\n\nUse Cases: Liquidity analysis, price discovery, trading strategy refinement, market research.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        ticker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.lt?': type('string'),
        'timestamp.lte?': type('string'),
        'session_end_date?': type('string'),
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
            'ask_price?': type('number').describe(
              'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
            ),
            'ask_size?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The quote size represents the number of futures contracts available at the given ask price.',
            ),
            'ask_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The time when the ask price was submitted to the exchange.'),
            'bid_price?': type('number').describe(
              'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
            ),
            'bid_size?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The quote size represents the number of futures contracts available at the given bid price.',
            ),
            'bid_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The time when the bid price was submitted to the exchange.'),
            channel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The CME multicast channel this event was sourced from.',
            ),
            report_sequence: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The reporting sequence number.'),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The unique sequence number assigned to this quote by the exchange.'),
            'session_end_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
            ),
            ticker: type('string').describe(
              'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
            ),
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The time when the quote was generated at the exchange to nanosecond precision.',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1Schedules: oc
    .route({
      method: 'GET',
      path: '/futures/v1/schedules',
      tags: ['us_futures'],
      summary: 'Futures Schedules API',
      description:
        'The Schedules API provides a unified way to retrieve trading schedules for futures markets, returning precise session open and close times, intraday breaks, and any adjustments for holidays or special events. You can filter schedules by session_end_date or retrieve the schedule for a single product using its product code. All times are returned in Coordinated Universal Time (UTC), making it straightforward to align trading, execution, and operational workflows across systems.\n\nUse Cases: Schedule planning, market analysis, strategy alignment, risk and operations management.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'product_code?': type('string'),
        'product_code.any_of?': type('string'),
        'product_code.gt?': type('string'),
        'product_code.gte?': type('string'),
        'product_code.lt?': type('string'),
        'product_code.lte?': type('string'),
        'session_end_date?': type('string'),
        'session_end_date.gt?': type('string'),
        'session_end_date.gte?': type('string'),
        'session_end_date.lt?': type('string'),
        'session_end_date.lte?': type('string'),
        'trading_venue?': type('string'),
        'trading_venue.any_of?': type('string'),
        'trading_venue.gt?': type('string'),
        'trading_venue.gte?': type('string'),
        'trading_venue.lt?': type('string'),
        'trading_venue.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'event?': type('string').describe('The type of session on the given trading date.'),
            'product_code?': type('string').describe('The product code of the futures contract.'),
            'product_name?': type('string').describe(
              'The name of the futures product to which this schedule applies.',
            ),
            'session_end_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
            ),
            'timestamp?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp for the given market event.'),
            'trading_venue?': type('string').describe(
              "The trading venue (MIC) for the exchange on which this schedule's product trades.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1Snapshot: oc
    .route({
      method: 'GET',
      path: '/futures/v1/snapshot',
      tags: ['us_futures'],
      summary: 'futures_snapshot_v1 API',
      description: 'Retrieve a snapshot of the most recent futures contract data.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'product_code?': type('string'),
        'product_code.any_of?': type('string'),
        'product_code.gt?': type('string'),
        'product_code.gte?': type('string'),
        'product_code.lt?': type('string'),
        'product_code.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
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
            details: type({
              'product_code?': 'string',
              'settlement_date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The day that this contract is settled.'),
              'ticker?': 'string',
            }),
            'last_minute?': type({
              'close?': type('number').describe('The price at the end of the minute bar.'),
              'high?': type('number').describe('The highest price reached in the minute bar.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The timestamp indicating the most recent update to the minute bar.'),
              'low?': type('number').describe('The lowest price reached in the minute bar.'),
              'open?': type('number').describe('The opening price at the start of the minute bar.'),
              'timeframe?': type('string').describe(
                'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
              ),
              'volume?': type('number').describe(
                'The number of contracts traded in the minute bar.',
              ),
            }),
            'last_quote?': type({
              'ask?': type('number').describe('The lowest price a seller is willing to accept.'),
              'ask_size?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The number of contracts available at the ask price.'),
              'ask_timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The time when the best ask price was last updated.'),
              'bid?': type('number').describe('The highest price a buyer is willing to pay.'),
              'bid_size?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The number of contracts available at the bid price.'),
              'bid_timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The time when the best bid price was last updated.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The time when the quote was generated at the exchange to nanosecond precision.',
                ),
              'timeframe?': type('string').describe(
                'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
              ),
            }),
            'last_trade?': type({
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The time when the trade was generated at the exchange to nanosecond precision.',
                ),
              'price?': type('number').describe(
                'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
              ),
              'size?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The total number of contracts exchanged between buyers and sellers on a given trade.',
                ),
              'timeframe?': type('string').describe(
                'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
              ),
            }),
            'session?': type({
              'change?': type('number').describe('The change in price during this session.'),
              'change_percent?': type('number').describe(
                'The percentage change in price during this session.',
              ),
              'close?': type('number').describe('The price at the end of the session.'),
              'high?': type('number').describe('The highest price reached in the session.'),
              'low?': type('number').describe('The lowest price reached in the session.'),
              'open?': type('number').describe('The opening price at the start of the session.'),
              'previous_settlement?': type('number').describe(
                'The settlement price of the previous session.',
              ),
              'settlement_price?': type('number').describe(
                'The final settlement price at the end of the session.',
              ),
              'volume?': type('number').describe('The number of contracts traded in the session.'),
            }),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getFuturesV1TradesTicker: oc
    .route({
      method: 'GET',
      path: '/futures/v1/trades/{ticker}',
      tags: ['us_futures'],
      description:
        'Retrieve comprehensive, tick-level trade data for a specified futures contract ticker over a defined time range. Each record includes the trade price, size, session start date, and precise timestamps, capturing individual trade events throughout the period. This granular data is essential for constructing aggregated bars and performing detailed analyses of intraday price movements, making it a valuable tool for backtesting, algorithmic strategy development, and market research.\n\nUse Cases: Intraday analysis, algorithmic trading, backtesting, market research.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        ticker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.lt?': type('string'),
        'timestamp.lte?': type('string'),
        'session_end_date?': type('string'),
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
            channel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The CME multicast channel this event was sourced from.',
            ),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
            ),
            report_sequence: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The reporting sequence number.'),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The unique sequence number assigned to this trade.'),
            'session_end_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
            ),
            'size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total number of contracts exchanged between buyers and sellers on a given trade.',
              ),
            ticker: type('string').describe(
              'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
            ),
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The time when the trade was generated at the exchange to nanosecond precision.',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1AdminMessages: oc
    .route({
      method: 'GET',
      path: '/options/v1/admin-messages',
      tags: ['us_options'],
      description:
        "OPRA administrative messages: the free-text channel of the OPRA feed, carrying FLEX option prints and quotes, operational notices, and other messages that don't fit a fixed format. One record per OPRA Category C message, written once and never modified.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'timestamp?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.lt?': type('string'),
        'timestamp.lte?': type('string'),
        'exchange?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
            exchange: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The exchange ID. See Exchanges mapping for details.',
            ),
            id: type('string').describe(
              'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
            ),
            message: type('string').describe(
              'The administrative message text as distributed by OPRA.',
            ),
            'retransmission?': type('boolean').describe(
              'True if this record was retransmitted. Omitted when false.',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which admin events happened. These are increasing and unique, but will not always be sequential.',
              ),
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The SIP timestamp in Unix nanoseconds.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1Analytics: oc
    .route({
      method: 'GET',
      path: '/options/v1/analytics',
      tags: ['us_options'],
      description:
        'Daily end-of-day greeks and implied volatility for every listed US options contract, with every input used to compute them.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'underlying_ticker?': type('string'),
        'underlying_ticker.any_of?': type('string'),
        'expiration_date?': type('string'),
        'contract_type?': type("'call' | 'put'"),
        'contract_type.any_of?': type("'call' | 'put'"),
        'date?': type('string'),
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
            'ask?': type('number').describe('NBBO ask 15 minutes before the close'),
            'bid?': type('number').describe('NBBO bid 15 minutes before the close'),
            contract_type: type('string').describe('call or put'),
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The trading date the values reflect'),
            'delta?': type('number').describe(
              'Change in option price per $1 move in the underlying',
            ),
            dividend_yield: type('number').describe(
              'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
            ),
            exercise_style: type('string').describe('american or european'),
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Contract expiration date'),
            'gamma?': type('number').describe('Change in delta per $1 move in the underlying'),
            'implied_volatility?': type('number').describe(
              'Annualized implied volatility solved against option_price, as a decimal (0.48 means 48%). Null when the solver cannot produce a value',
            ),
            model: type('string').describe('Pricing model: binomial'),
            'open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Open interest as published the morning of date, for the prior trading day's close",
              ),
            'option_price?': type('number').describe(
              'The option price the solver used: the NBBO midpoint 15 minutes before the close',
            ),
            'quote_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Nanosecond timestamp of the NBBO used'),
            'rho?': type('number').describe(
              'Change in option price per 1 percentage point move in the risk-free rate',
            ),
            'risk_free_rate?': type('number').describe(
              "Annualized Treasury yield at the option's maturity, interpolated on the curve published before date, as a decimal",
            ),
            'root?': type('string').describe('Option root symbol'),
            strike_price: type('number').describe('Contract strike price'),
            'theta?': type('number').describe('Change in option price per calendar day'),
            ticker: type('string').describe(
              'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
            ),
            'underlying_price?': type('number').describe(
              'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
            ),
            'underlying_ticker?': type('string').describe('Underlying symbol'),
            'underlying_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Nanosecond timestamp of the underlying price used'),
            'vega?': type('number').describe(
              'Change in option price per 1 point move in implied volatility',
            ),
            volume: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contracts traded on date'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1AnalyticsExpiration: oc
    .route({
      method: 'GET',
      path: '/options/v1/analytics/expiration',
      tags: ['us_options'],
      description:
        'Daily options analytics per underlying asset and expiration date: open interest, max pain, gamma exposure and delta exposure. Only standard contracts that deliver 100 shares count.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'underlying_ticker?': type('string'),
        'underlying_ticker.any_of?': type('string'),
        'expiration_date?': type('string'),
        'expiration_date.gt?': type('string'),
        'expiration_date.gte?': type('string'),
        'expiration_date.lt?': type('string'),
        'expiration_date.lte?': type('string'),
        'date?': type('string'),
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
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
            ),
            'delta_exposure?': type('number').describe(
              'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
            ),
            'excluded_open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
              ),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The expiration date of the contracts (formatted as YYYY-MM-DD).'),
            'gamma_exposure?': type('number').describe(
              'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
            ),
            'gamma_exposure_calls?': type('number').describe(
              'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
            ),
            'gamma_exposure_puts?': type('number').describe(
              'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
            ),
            'max_pain?': type('number').describe(
              'The strike price at which the open contracts of this expiration date have the smallest total value if the underlying asset settles there. Every strike price of the expiration date is a candidate. If strike prices tie, the lower one. Null if the expiration date has no open interest.',
            ),
            'open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_calls?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_puts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_with_greeks?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
              ),
            'underlying_price?': type('number').describe(
              'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract of the expiration date has Greeks.',
            ),
            'underlying_ticker?': type('string').describe(
              'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1AnalyticsStrike: oc
    .route({
      method: 'GET',
      path: '/options/v1/analytics/strike',
      tags: ['us_options'],
      description:
        'Daily options analytics per underlying asset and strike price, summed over all expiration dates: open interest, gamma exposure and delta exposure. Only standard contracts that deliver 100 shares count.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'underlying_ticker?': type('string'),
        'underlying_ticker.any_of?': type('string'),
        'strike_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'date?': type('string'),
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
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
            ),
            'delta_exposure?': type('number').describe(
              'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
            ),
            'excluded_open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
              ),
            'gamma_exposure?': type('number').describe(
              'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
            ),
            'gamma_exposure_calls?': type('number').describe(
              'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
            ),
            'gamma_exposure_puts?': type('number').describe(
              'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
            ),
            'open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_calls?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_puts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_with_greeks?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
              ),
            'strike_price?': type('number').describe(
              'The strike price. The values sum the contracts of all expiration dates at this strike price.',
            ),
            'underlying_price?': type('number').describe(
              'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract at this strike price has Greeks.',
            ),
            'underlying_ticker?': type('string').describe(
              'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1AnalyticsUnderlying: oc
    .route({
      method: 'GET',
      path: '/options/v1/analytics/underlying',
      tags: ['us_options'],
      description:
        'Daily options analytics per underlying asset: open interest, put/call ratio, gamma exposure, delta exposure, the call and put walls, and the gamma flip. Only standard contracts that deliver 100 shares count.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'underlying_ticker?': type('string'),
        'underlying_ticker.any_of?': type('string'),
        'date?': type('string'),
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
            'call_wall?': type('number').describe(
              'The strike price at or above underlying_price with the largest call gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no call contract at or above underlying_price has gamma exposure.',
            ),
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
            ),
            'delta_exposure?': type('number').describe(
              'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
            ),
            'excluded_open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
              ),
            'gamma_exposure?': type('number').describe(
              'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
            ),
            'gamma_exposure_calls?': type('number').describe(
              'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
            ),
            'gamma_exposure_puts?': type('number').describe(
              'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
            ),
            'gamma_flip?': type('number').describe(
              'The price where the running sum of net gamma exposure changes sign. The sum runs over the strike prices from the lowest up, and the price is interpolated linearly between the two adjacent strike prices. If the sum changes sign more than once, the crossing nearest underlying_price. Strike prices without gamma exposure are skipped. Null if the sum does not change sign.',
            ),
            'open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_calls?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_puts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
              ),
            'open_interest_with_greeks?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
              ),
            'put_call_ratio?': type('number').describe(
              'open_interest_puts divided by open_interest_calls. Null if there is no call open interest.',
            ),
            'put_wall?': type('number').describe(
              'The strike price at or below underlying_price with the most negative put gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no put contract at or below underlying_price has gamma exposure.',
            ),
            'underlying_price?': type('number').describe(
              'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract has Greeks.',
            ),
            'underlying_ticker?': type('string').describe(
              'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1Exchanges: oc
    .route({
      method: 'GET',
      path: '/options/v1/exchanges',
      tags: ['us_options'],
      description:
        'US options exchanges and trading venues including traditional options exchanges (CBOE, ISE, etc.), Securities Information Processors (SIP), and other options market infrastructure for derivatives trading.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'acronym?': type('string').describe(
              "Exchange acronym or short name (e.g., 'ISE', 'GEMX') - may be null for some venues.",
            ),
            id: type('string').describe(
              'Numeric identifier for the options trading venue or exchange.',
            ),
            locale: type('string').describe('Geographic location code.'),
            'mic?': type('string').describe(
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code identifying the specific options market.',
            ),
            name: type('string').describe(
              'Full official name of the options exchange or trading venue.',
            ),
            'operating_mic?': type('string').describe(
              'Operating Market Identifier Code - identifies the parent organization or operating entity.',
            ),
            'participant_id?': type('string').describe(
              'Single-character participant identifier used in consolidator market data feeds and options trade reporting.',
            ),
            type: type('string').describe(
              "Type of venue: 'exchange' for options exchanges, 'SIP' for Securities Information Processors like OPRA (Options Price Reporting Authority).",
            ),
            'url?': type('string').describe(
              'Official website URL of the organization operating the options exchange.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1OpenInterest: oc
    .route({
      method: 'GET',
      path: '/options/v1/open-interest',
      tags: ['us_options'],
      description:
        "Daily open interest for every US options contract as reported by OPRA, one row per contract per trading day, with the contract's underlying, type, expiration and strike.",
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
        'root?': type('string'),
        'root.any_of?': type('string'),
        'root.gt?': type('string'),
        'root.gte?': type('string'),
        'root.lt?': type('string'),
        'root.lte?': type('string'),
        'contract_type?': type("'call' | 'put'"),
        'contract_type.any_of?': type("'call' | 'put'"),
        'expiration_date?': type('string'),
        'expiration_date.gt?': type('string'),
        'expiration_date.gte?': type('string'),
        'expiration_date.lt?': type('string'),
        'expiration_date.lte?': type('string'),
        'date?': type('string'),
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
            'contract_type?': type('string').describe(
              'The contract type. Possible values: call, put.',
            ),
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The trading date the open interest applies to (formatted as YYYY-MM-DD).'),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date the contract expires (formatted as YYYY-MM-DD).'),
            'open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The number of outstanding contracts that have not been closed or exercised, as of the last open interest update of the day.',
              ),
            'root?': type('string').describe(
              'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
            ),
            'strike_price?': type('number').describe('The strike price of the contract.'),
            ticker: type('string').describe(
              'The options ticker symbol (e.g., O:SPY260123C00687000).',
            ),
            'underlying_ticker?': type('string').describe(
              "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1OpenInterestUnderlying: oc
    .route({
      method: 'GET',
      path: '/options/v1/open-interest/underlying',
      tags: ['us_options'],
      description:
        "Daily open interest for US options rolled up across each underlying's whole chain, as reported by OPRA, with the call and put split.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'underlying_ticker?': type('string'),
        'underlying_ticker.any_of?': type('string'),
        'underlying_ticker.gt?': type('string'),
        'underlying_ticker.gte?': type('string'),
        'underlying_ticker.lt?': type('string'),
        'underlying_ticker.lte?': type('string'),
        'date?': type('string'),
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
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The trading date the open interest applies to (formatted as YYYY-MM-DD).'),
            'open_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Total open interest across every contract on the underlying.'),
            open_interest_calls: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("Total open interest across the underlying's call contracts."),
            open_interest_puts: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("Total open interest across the underlying's put contracts."),
            'underlying_ticker?': type('string').describe(
              'The ticker of the underlying (e.g., SPX). Totals cover every root on the underlying, so weekly roots (SPXW) and roots adjusted after a corporate action (AMCR1) are included.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV1UnusualTrades: oc
    .route({
      method: 'GET',
      path: '/options/v1/unusual-trades',
      tags: ['us_options'],
      description:
        'Contains unusual trades for US options contracts, from real-time data for the most recent days and from historical trade records before that. A trade qualifies when its notional premium (price x size x 100) is $100,000 or more, when its size is 1,000 contracts or more, or when it is an intermarket sweep (condition 219). Cancels, late reports, and compression trades are excluded. The flags column lists every case the trade meets. Each record captures trade execution details including pricing, timing, and exchange information.',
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
        'sip_timestamp?': type('string'),
        'sip_timestamp.gt?': type('string'),
        'sip_timestamp.gte?': type('string'),
        'sip_timestamp.lt?': type('string'),
        'sip_timestamp.lte?': type('string'),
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
            'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            'exchange?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'flags?': type('string[]').describe(
              'The unusual-activity cases the trade meets, as a list. Values: block_premium (notional premium of $100,000 or more), block_size (1,000 contracts or more), iso (intermarket sweep, condition 219). A trade that meets several cases carries every matching flag.',
            ),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole contract of this trade.',
            ),
            'root?': type('string').describe(
              'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            'size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The size of a trade (also known as volume), in contracts.'),
            ticker: type('string').describe(
              'The options ticker symbol (e.g., O:SPY260123C00687000).',
            ),
            'underlying_ticker?': type('string').describe(
              "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV3QuotesTicker: oc
    .route({
      method: 'GET',
      path: '/options/v3/quotes/{ticker}',
      tags: ['us_options'],
      description:
        'Contains NBBO (National Best Bid and Offer) quote records for US options contracts, capturing bid/ask prices, sizes, and exchange attribution at nanosecond precision.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        ticker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.lt?': type('string'),
        'timestamp.lte?': type('string'),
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
            ask_exchange: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The exchange ID reporting the ask side of the quote.'),
            ask_price: type('number').describe('The ask price.'),
            ask_size: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The size available at the ask price.'),
            bid_exchange: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The exchange ID reporting the bid side of the quote.'),
            bid_price: type('number').describe('The bid price.'),
            bid_size: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The size available at the bid price.'),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              ),
            'sip_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
              ),
            ticker: type('string').describe(
              'The options ticker symbol (e.g., O:SPY260123C00687000).',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getOptionsV3TradesTicker: oc
    .route({
      method: 'GET',
      path: '/options/v3/trades/{ticker}',
      tags: ['us_options'],
      description:
        'Contains individual trade transactions for US options contracts, capturing trade execution details including pricing, timing, and exchange information.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        ticker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.lt?': type('string'),
        'timestamp.lte?': type('string'),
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
            'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            exchange: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The exchange ID.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole contract of this trade.',
            ),
            'sequence_number?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              ),
            'sip_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The size of a trade (also known as volume).'),
            ticker: type('string').describe(
              'The options ticker symbol (e.g., O:SPY260123C00687000).',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksDevTradesTicker: oc
    .route({
      method: 'GET',
      path: '/stocks/dev/trades/{ticker}',
      tags: ['us_stocks_all'],
      description:
        'Contains individual trade transactions for US stocks, capturing trade execution details including pricing, timing, and exchange information.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        ticker: type('string'),
        'sip_timestamp?': type('string'),
        'sip_timestamp.gt?': type('string'),
        'sip_timestamp.gte?': type('string'),
        'sip_timestamp.lt?': type('string'),
        'sip_timestamp.lte?': type('string'),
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
            'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            'correction?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The trade correction indicator.'),
            'exchange?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The size of a trade (also known as volume).',
            ),
            size_fraction: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fractional size of a trade (also known as volume).'),
            'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            ),
            ticker: type('string').describe('The ticker symbol.'),
            'trf_id?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The ID for the Trade Reporting Facility where the trade took place.'),
            'trf_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
              ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilings10KVXSections: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/10-K/vX/sections',
      tags: ['reference'],
      description:
        'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'section?': type("'business' | 'risk_factors'"),
        'section.any_of?': type("'business' | 'risk_factors'"),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'period_end?': type('string'),
        'period_end.gt?': type('string'),
        'period_end.gte?': type('string'),
        'period_end.lt?': type('string'),
        'period_end.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe('SEC URL source for the full filing.'),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Period end date that the filing relates to (formatted as YYYY-MM-DD).'),
            'section?': type('string').describe(
              "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
            ),
            'text?': type('string').describe(
              'Full raw text content of the section, including headers and formatting.',
            ),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilings10KVX0Sections: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/10-K/vX_0/sections',
      tags: ['reference'],
      description:
        'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'section?': type("'business' | 'risk_factors'"),
        'section.any_of?': type("'business' | 'risk_factors'"),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'period_end?': type('string'),
        'period_end.gt?': type('string'),
        'period_end.gte?': type('string'),
        'period_end.lt?': type('string'),
        'period_end.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe('SEC URL source for the full filing.'),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Period end date that the filing relates to (formatted as YYYY-MM-DD).'),
            'section?': type('string').describe(
              "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
            ),
            'text?': type('string').describe(
              'Full raw text content of the section, including headers and formatting.',
            ),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilings8KVXDisclosures: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/8-K/vX/disclosures',
      tags: ['reference'],
      description:
        'SEC 8-K filing disclosure categorization. A single 8-K filing can produce multiple rows when it covers multiple disclosure types — each row represents one tagged disclosure within the filing, classified into primary, secondary, and tertiary categories with a supporting text excerpt. The full classification list is available at /stocks/taxonomies/vX/disclosures.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'filing_date?': type('string'),
        'filing_date.any_of?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'tertiary_category?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
            ),
            'cik?': type('string').describe(
              'SEC Central Index Key of the filer (10 digits, zero-padded).',
            ),
            'filing_date?': type('string').describe(
              'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            ),
            'filing_url?': type('string').describe(
              'Direct URL to the full submission text file for the filing on SEC EDGAR.',
            ),
            'primary_category?': type('string').describe(
              "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            ),
            'secondary_category?': type('string').describe(
              "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            ),
            'supporting_text?': type('string').describe(
              'A verbatim excerpt from the filing text supporting the assigned categories.',
            ),
            'tertiary_category?': type('string').describe(
              "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilings8KVXText: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/8-K/vX/text',
      tags: ['reference'],
      description:
        'SEC 8-K filings text providing parsed content from current report filings. 8-K forms report material events such as earnings, acquisitions, executive changes, and other significant corporate events.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'form_type?': type('string'),
        'form_type.any_of?': type('string'),
        'form_type.gt?': type('string'),
        'form_type.gte?': type('string'),
        'form_type.lt?': type('string'),
        'form_type.lte?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'accession_number?': type('string').describe(
              "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
            ),
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe('SEC URL source for the full filing.'),
            'form_type?': type('string').describe(
              "SEC form type (e.g., '8-K', '8-K/A' for amendments).",
            ),
            'items_text?': type('string').describe(
              'Parsed text content from the 8-K filing, including item numbers and descriptions.',
            ),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilingsVX13F: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/vX/13-F',
      tags: ['reference'],
      description:
        'SEC Form 13F filings data showing institutional investment manager holdings. Form 13F is required to be filed quarterly by institutional investment managers with at least $100 million in qualifying assets under management.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'filer_cik?': type('string'),
        'filer_cik.any_of?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
            ),
            'cusip?': type('string').describe('The CUSIP identifier for the held security.'),
            'file_number?': type('string').describe(
              'The 13F-specific file number assigned to the filer.',
            ),
            'filer_cik?': type('string').describe(
              'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
            ),
            'filer_name?': type('string').describe(
              "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'film_number?': type('string').describe('SEC EDGAR film number for the filing.'),
            'form_type?': type('string').describe(
              "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
            ),
            'investment_discretion?': type('string').describe(
              'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the company whose securities are held.',
            ),
            'market_value?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Market value of the holding in USD.'),
            'other_managers?': type('string[]').describe(
              'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
            ),
            'period?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The quarter end date that the filing covers (formatted as YYYY-MM-DD).'),
            'put_call?': type('string').describe(
              'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
            ),
            'shares_or_principal_amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares or principal amount held.'),
            'shares_or_principal_type?': type('string').describe(
              'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
            ),
            'title_of_class?': type('string').describe(
              "Description of the class of securities held (e.g., 'COM', 'CL A').",
            ),
            'voting_authority_none?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares with no voting authority.'),
            'voting_authority_shared?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares with shared voting authority.'),
            'voting_authority_sole?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares with sole voting authority.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilingsVXForm3: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/vX/form-3',
      tags: ['reference'],
      description:
        'SEC Form 3 filings reporting initial statements of beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) when they first acquire a position.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'issuer_cik?': type('string'),
        'issuer_cik.any_of?': type('string'),
        'owner_cik?': type('string'),
        'owner_cik.any_of?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'form_type?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            ),
            'aff_10b5_one?': type('boolean').describe(
              'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
            ),
            'date_of_original_submission?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
            ),
            'direct_or_indirect?': type('string').describe(
              "Whether ownership is direct ('D') or indirect ('I').",
            ),
            'exercise_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
            'exercise_price?': type('number').describe(
              'Exercise or conversion price of derivative securities in USD.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
              .array()
              .describe(
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
              ),
            'form_type?': type('string').describe(
              "SEC form type ('3' for initial filing, '3/A' for amendments).",
            ),
            'is_director?': type('boolean').describe(
              'Whether the reporting owner is a director of the issuer.',
            ),
            'is_officer?': type('boolean').describe(
              'Whether the reporting owner is an officer of the issuer.',
            ),
            'is_other?': type('boolean').describe(
              'Whether the reporting owner has another relationship with the issuer.',
            ),
            'is_ten_percent_owner?': type('boolean').describe(
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filing.',
            ),
            'nature_of_ownership?': type('string').describe(
              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
            ),
            'not_subject_to_section_16?': type('boolean').describe(
              'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
            ),
            'officer_title?': type('string').describe(
              'Title of the officer, if the reporting owner is an officer.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity).',
            ),
            'period_of_report?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
            'remarks?': type('string').describe('Additional remarks included in the filing.'),
            'security_title?': type('string').describe(
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            ),
            'security_type?': type('string').describe(
              "Type of security ('non-derivative' or 'derivative').",
            ),
            'shares_owned?': type('number').describe('Number of shares beneficially owned.'),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            ),
            'underlying_security_shares?': type('number').describe(
              'Number of underlying shares for derivative holdings.',
            ),
            'underlying_security_title?': type('string').describe(
              'Title of the underlying security for derivative holdings.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilingsVXForm4: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/vX/form-4',
      tags: ['reference'],
      description:
        'SEC Form 4 filings reporting changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within two business days of a transaction.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'issuer_cik?': type('string'),
        'issuer_cik.any_of?': type('string'),
        'owner_cik?': type('string'),
        'owner_cik.any_of?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'form_type?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'transaction_code?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            ),
            'aff_10b5_one?': type('boolean').describe(
              'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
            ),
            'date_of_original_submission?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
            ),
            'deemed_execution_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
            ),
            'direct_or_indirect?': type('string').describe(
              "Whether ownership is direct ('D') or indirect ('I').",
            ),
            'equity_swap_involved?': type('boolean').describe(
              'Whether an equity swap was involved in the transaction.',
            ),
            'exercise_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
            'exercise_price?': type('number').describe(
              'Exercise or conversion price of derivative securities in USD.',
            ),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Expiration date for derivative securities (formatted as YYYY-MM-DD).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
              .array()
              .describe(
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
              ),
            'form_type?': type('string').describe(
              "SEC form type ('4' for standard filing, '4/A' for amendments).",
            ),
            'is_director?': type('boolean').describe(
              'Whether the reporting owner is a director of the issuer.',
            ),
            'is_officer?': type('boolean').describe(
              'Whether the reporting owner is an officer of the issuer.',
            ),
            'is_other?': type('boolean').describe(
              'Whether the reporting owner has another relationship with the issuer.',
            ),
            'is_ten_percent_owner?': type('boolean').describe(
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filing.',
            ),
            'nature_of_ownership?': type('string').describe(
              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
            ),
            'not_subject_to_section_16?': type('boolean').describe(
              'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
            ),
            'officer_title?': type('string').describe(
              'Title of the officer, if the reporting owner is an officer.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity).',
            ),
            'period_of_report?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
            'record_type?': type('string').describe(
              "Type of record in the filing (e.g., 'transaction', 'holding').",
            ),
            'remarks?': type('string').describe('Additional remarks included in the filing.'),
            'security_title?': type('string').describe(
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            ),
            'security_type?': type('string').describe(
              "Type of security ('non-derivative' or 'derivative').",
            ),
            'shares_owned_following_transaction?': type('number').describe(
              'Total shares beneficially owned after the transaction.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            ),
            'transaction_acquired_disposed?': type('string').describe(
              "Whether shares were acquired ('A') or disposed of ('D').",
            ),
            'transaction_code?': type('string').describe(
              "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the transaction (formatted as YYYY-MM-DD).'),
            'transaction_price_per_share?': type('number').describe(
              'Price per share of the transaction in USD.',
            ),
            'transaction_shares?': type('number').describe(
              'Number of shares involved in the transaction.',
            ),
            'transaction_timeliness?': type('string').describe(
              "Timeliness of the filing: 'O' (on time) or 'L' (late).",
            ),
            'transaction_value?': type('number').describe(
              'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
            ),
            'underlying_security_shares?': type('number').describe(
              'Number of underlying shares for derivative transactions.',
            ),
            'underlying_security_title?': type('string').describe(
              'Title of the underlying security for derivative transactions.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilingsVXForm5: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/vX/form-5',
      tags: ['reference'],
      description:
        "SEC Form 5 filings: annual statements of changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within 45 days of the issuer's fiscal year end to report transactions that were exempt from or deferred from Form 4, and any Form 4 transactions that were not reported on time. A filing with several reporting owners has one row per owner for each transaction or holding.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'issuer_cik?': type('string'),
        'issuer_cik.any_of?': type('string'),
        'owner_cik?': type('string'),
        'owner_cik.any_of?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'form_type?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'transaction_code?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            ),
            'aff_10b5_one?': type('boolean').describe(
              'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
            ),
            'date_of_original_submission?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
            ),
            'deemed_execution_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
            ),
            'direct_or_indirect?': type('string').describe(
              "Whether ownership is direct ('D') or indirect ('I').",
            ),
            'equity_swap_involved?': type('boolean').describe(
              'Whether an equity swap was involved in the transaction.',
            ),
            'exercise_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
            'exercise_price?': type('number').describe(
              'Exercise or conversion price of derivative securities in USD.',
            ),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Expiration date for derivative securities (formatted as YYYY-MM-DD).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
              .array()
              .describe(
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
              ),
            'form3_holdings_reported?': type('boolean').describe(
              'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
            ),
            'form4_transactions_reported?': type('boolean').describe(
              'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
            ),
            'form_type?': type('string').describe(
              "SEC form type ('5' for standard filing, '5/A' for amendments).",
            ),
            'is_director?': type('boolean').describe(
              'Whether the reporting owner is a director of the issuer.',
            ),
            'is_officer?': type('boolean').describe(
              'Whether the reporting owner is an officer of the issuer.',
            ),
            'is_other?': type('boolean').describe(
              'Whether the reporting owner has another relationship with the issuer.',
            ),
            'is_ten_percent_owner?': type('boolean').describe(
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filing.',
            ),
            'nature_of_ownership?': type('string').describe(
              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
            ),
            'not_subject_to_section_16?': type('boolean').describe(
              'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
            ),
            'officer_title?': type('string').describe(
              'Title of the officer, if the reporting owner is an officer.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity).',
            ),
            'period_of_report?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('End of the fiscal year the filing covers (formatted as YYYY-MM-DD).'),
            'record_type?': type('string').describe(
              "Type of record in the filing ('transaction' or 'holding').",
            ),
            'remarks?': type('string').describe('Additional remarks included in the filing.'),
            'security_title?': type('string').describe(
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            ),
            'security_type?': type('string').describe(
              "Type of security ('non_derivative' or 'derivative').",
            ),
            'shares_owned_following_transaction?': type('number').describe(
              'Total shares beneficially owned after the transaction, or currently held for holdings.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            ),
            'transaction_acquired_disposed?': type('string').describe(
              "Whether shares were acquired ('A') or disposed of ('D').",
            ),
            'transaction_code?': type('string').describe(
              "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.'),
            'transaction_form_type?': type('string').describe(
              "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
            ),
            'transaction_price_per_share?': type('number').describe(
              'Price per share of the transaction in USD.',
            ),
            'transaction_shares?': type('number').describe(
              'Number of shares involved in the transaction.',
            ),
            'transaction_timeliness?': type('string').describe(
              "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
            ),
            'transaction_value?': type('number').describe(
              'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
            ),
            'underlying_security_shares?': type('number').describe(
              'Number of underlying shares for derivative securities.',
            ),
            'underlying_security_title?': type('string').describe(
              'Title of the underlying security for derivative securities.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilingsVXIndex: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/vX/index',
      tags: ['reference'],
      description:
        'SEC EDGAR master index providing metadata for all SEC filings including form types, filing dates, and direct links to source documents.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'form_type?': type('string'),
        'form_type.any_of?': type('string'),
        'form_type.gt?': type('string'),
        'form_type.gte?': type('string'),
        'form_type.lt?': type('string'),
        'form_type.lte?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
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
            'accession_number?': type('string').describe(
              "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
            ),
            'cik?': type('string').describe(
              'SEC Central Index Key (CIK) identifying the filing entity.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'form_type?': type('string').describe(
              "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.).",
            ),
            'issuer_name?': type('string').describe(
              'Name of the company or entity that submitted the filing.',
            ),
            'ticker?': type('string').describe(
              'Stock ticker symbol for the filing entity, if available.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFilingsVXRiskFactors: oc
    .route({
      method: 'GET',
      path: '/stocks/filings/vX/risk-factors',
      tags: ['reference'],
      description: "The risk factors identified in companies' 10K filings.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'filing_date?': type('string'),
        'filing_date.any_of?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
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
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type('string').describe(
              'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            ),
            'primary_category?': type('string').describe('Top-level risk category'),
            'secondary_category?': type('string').describe('Mid-level risk category'),
            'supporting_text?': type('string').describe(
              'Snippet of text to support the given label',
            ),
            'tertiary_category?': type('string').describe('Most specific risk classification'),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFinancialsV1BalanceSheets: oc
    .route({
      method: 'GET',
      path: '/stocks/financials/v1/balance-sheets',
      tags: ['financials'],
      description:
        "A comprehensive financial dataset containing quarterly and annual balance sheet data for public companies. Includes detailed asset, liability, and equity positions representing the company's financial position at specific points in time. Balance sheet data represents point-in-time snapshots rather than cumulative flows, showing what the company owns, owes, and shareholders' equity as of each period end date.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'period_end?': type('string'),
        'period_end.gt?': type('string'),
        'period_end.gte?': type('string'),
        'period_end.lt?': type('string'),
        'period_end.lte?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
        'fiscal_quarter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeframe?': type('string'),
        'timeframe.any_of?': type('string'),
        'timeframe.gt?': type('string'),
        'timeframe.gte?': type('string'),
        'timeframe.lt?': type('string'),
        'timeframe.lte?': type('string'),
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
            'accounts_payable?': type('number').describe(
              'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
            ),
            'accrued_and_other_current_liabilities?': type('number').describe(
              'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
            ),
            'accumulated_other_comprehensive_income?': type('number').describe(
              'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
            ),
            'additional_paid_in_capital?': type('number').describe(
              'Amount received from shareholders in excess of the par or stated value of shares issued.',
            ),
            'cash_and_equivalents?': type('number').describe(
              'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
            ),
            'cik?': type('string').describe(
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            ),
            'commitments_and_contingencies?': type('number').describe(
              'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
            ),
            'common_stock?': type('number').describe(
              'Par or stated value of common shares outstanding representing basic ownership in the company.',
            ),
            'debt_current?': type('number').describe(
              'Short-term borrowings and the current portion of long-term debt due within one year.',
            ),
            'deferred_revenue_current?': type('number').describe(
              'Customer payments received in advance for goods or services to be delivered within one year.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            ),
            'fiscal_quarter?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year for the reporting period.'),
            'goodwill?': type('number').describe(
              'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
            ),
            'intangible_assets_net?': type('number').describe(
              'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
            ),
            'inventories?': type('number').describe(
              'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
            ),
            'long_term_debt_and_capital_lease_obligations?': type('number').describe(
              'Long-term borrowings and capital lease obligations with maturities greater than one year.',
            ),
            'noncontrolling_interest?': type('number').describe(
              "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
            ),
            'other_assets?': type('number').describe(
              'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
            ),
            'other_current_assets?': type('number').describe(
              'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
            ),
            'other_equity?': type('number').describe(
              "Equity components not classified elsewhere in shareholders' equity.",
            ),
            'other_noncurrent_liabilities?': type('number').describe(
              'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
            ),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
            ),
            'preferred_stock?': type('number').describe(
              'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
            ),
            'property_plant_equipment_net?': type('number').describe(
              'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
            ),
            'receivables?': type('number').describe(
              'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
            ),
            'retained_earnings_deficit?': type('number').describe(
              'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
            ),
            'short_term_investments?': type('number').describe(
              'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            ),
            timeframe: type('string').describe(
              'The reporting period type. Possible values include: quarterly, annual.',
            ),
            'total_assets?': type('number').describe(
              'Sum of all current and non-current assets representing everything the company owns or controls.',
            ),
            'total_current_assets?': type('number').describe(
              'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
            ),
            'total_current_liabilities?': type('number').describe(
              'Sum of all liabilities expected to be settled within one year.',
            ),
            'total_equity?': type('number').describe(
              "Sum of all equity components representing shareholders' total ownership interest in the company.",
            ),
            'total_equity_attributable_to_parent?': type('number').describe(
              "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
            ),
            'total_liabilities?': type('number').describe(
              'Sum of all current and non-current liabilities representing everything the company owes.',
            ),
            'total_liabilities_and_equity?': type('number').describe(
              'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
            ),
            'treasury_stock?': type('number').describe(
              "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFinancialsV1CashFlowStatements: oc
    .route({
      method: 'GET',
      path: '/stocks/financials/v1/cash-flow-statements',
      tags: ['financials'],
      description:
        'A comprehensive financial dataset containing quarterly, annual, and trailing twelve-month cash flow statement data for public companies. Includes detailed operating, investing, and financing cash flows with proper TTM calculations that sum all cash flow components over four quarters. TTM records are validated to ensure exactly four distinct quarters spanning 250-400 days for accurate trailing twelve-month cash flow analysis.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'period_end?': type('string'),
        'period_end.gt?': type('string'),
        'period_end.gte?': type('string'),
        'period_end.lt?': type('string'),
        'period_end.lte?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
        'fiscal_quarter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeframe?': type('string'),
        'timeframe.any_of?': type('string'),
        'timeframe.gt?': type('string'),
        'timeframe.gte?': type('string'),
        'timeframe.lt?': type('string'),
        'timeframe.lte?': type('string'),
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
            'cash_from_operating_activities_continuing_operations?': type('number').describe(
              'Cash generated from continuing business operations before discontinued operations.',
            ),
            'change_in_cash_and_equivalents?': type('number').describe(
              'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
            ),
            'change_in_other_operating_assets_and_liabilities_net?': type('number').describe(
              'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
            ),
            'cik?': type('string').describe(
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            ),
            'depreciation_depletion_and_amortization?': type('number').describe(
              'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
            ),
            'dividends?': type('number').describe(
              'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
            ),
            'effect_of_currency_exchange_rate?': type('number').describe(
              'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            ),
            'fiscal_quarter?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year for the reporting period.'),
            'income_loss_from_discontinued_operations?': type('number').describe(
              'After-tax income or loss from business operations that have been discontinued.',
            ),
            'long_term_debt_issuances_repayments?': type('number').describe(
              'Net cash flows from issuing or repaying long-term debt obligations.',
            ),
            'net_cash_from_financing_activities?': type('number').describe(
              'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
            ),
            'net_cash_from_financing_activities_continuing_operations?': type('number').describe(
              'Cash flows from financing activities of continuing operations before discontinued operations.',
            ),
            'net_cash_from_financing_activities_discontinued_operations?': type('number').describe(
              'Cash flows from financing activities of discontinued business segments.',
            ),
            'net_cash_from_investing_activities?': type('number').describe(
              'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
            ),
            'net_cash_from_investing_activities_continuing_operations?': type('number').describe(
              'Cash flows from investing activities of continuing operations before discontinued operations.',
            ),
            'net_cash_from_investing_activities_discontinued_operations?': type('number').describe(
              'Cash flows from investing activities of discontinued business segments.',
            ),
            'net_cash_from_operating_activities?': type('number').describe(
              'Total cash generated or used by operating activities, representing cash flow from core business operations.',
            ),
            'net_cash_from_operating_activities_discontinued_operations?': type('number').describe(
              'Cash flows from operating activities of discontinued business segments.',
            ),
            'net_income?': type('number').describe(
              'Net income used as the starting point for operating cash flow calculations.',
            ),
            'noncontrolling_interests?': type('number').describe(
              'Cash flows related to minority shareholders in consolidated subsidiaries.',
            ),
            'other_cash_adjustments?': type('number').describe(
              'Other miscellaneous adjustments to cash flows not classified elsewhere.',
            ),
            'other_financing_activities?': type('number').describe(
              'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
            ),
            'other_investing_activities?': type('number').describe(
              'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
            ),
            'other_operating_activities?': type('number').describe(
              'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
            ),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The last date of the reporting period (formatted as YYYY-MM-DD).'),
            'purchase_of_property_plant_and_equipment?': type('number').describe(
              'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
            ),
            'sale_of_property_plant_and_equipment?': type('number').describe(
              'Cash inflows from disposing of fixed assets, typically reported as positive values.',
            ),
            'short_term_debt_issuances_repayments?': type('number').describe(
              'Net cash flows from issuing or repaying short-term debt obligations.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            ),
            'timeframe?': type('string').describe(
              'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFinancialsV1IncomeStatements: oc
    .route({
      method: 'GET',
      path: '/stocks/financials/v1/income-statements',
      tags: ['financials'],
      description:
        'A comprehensive database of income statement financial data for public companies, including key metrics such as revenue, expenses, and net income for various reporting periods.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'period_end?': type('string'),
        'period_end.gt?': type('string'),
        'period_end.gte?': type('string'),
        'period_end.lt?': type('string'),
        'period_end.lte?': type('string'),
        'filing_date?': type('string'),
        'filing_date.gt?': type('string'),
        'filing_date.gte?': type('string'),
        'filing_date.lt?': type('string'),
        'filing_date.lte?': type('string'),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
        'fiscal_quarter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeframe?': type('string'),
        'timeframe.any_of?': type('string'),
        'timeframe.gt?': type('string'),
        'timeframe.gte?': type('string'),
        'timeframe.lt?': type('string'),
        'timeframe.lte?': type('string'),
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
            'basic_earnings_per_share?': type('number').describe(
              'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
            ),
            'basic_shares_outstanding?': type('number').describe(
              'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
            ),
            'cik?': type('string').describe(
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            ),
            'consolidated_net_income_loss?': type('number').describe(
              'Total net income or loss for the consolidated entity including all subsidiaries.',
            ),
            'cost_of_revenue?': type('number').describe(
              'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
            ),
            'depreciation_depletion_amortization?': type('number').describe(
              'Non-cash expenses representing the allocation of asset costs over their useful lives.',
            ),
            'diluted_earnings_per_share?': type('number').describe(
              'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
            ),
            'diluted_shares_outstanding?': type('number').describe(
              'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
            ),
            'discontinued_operations?': type('number').describe(
              'After-tax results from business segments that have been or will be disposed of.',
            ),
            'ebitda?': type('number').describe(
              'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
            ),
            'equity_in_affiliates?': type('number').describe(
              "The company's share of income or losses from equity method investments in affiliated companies.",
            ),
            'extraordinary_items?': type('number').describe(
              'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            ),
            'fiscal_quarter?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year for the reporting period.'),
            'gross_profit?': type('number').describe(
              'Revenue minus cost of revenue, representing profit before operating expenses.',
            ),
            'income_before_income_taxes?': type('number').describe(
              'Pre-tax income calculated as operating income plus total other income/expense.',
            ),
            'income_taxes?': type('number').describe(
              'Income tax expense or benefit for the period.',
            ),
            'interest_expense?': type('number').describe(
              'Cost of borrowed funds, including interest on debt and other financing obligations.',
            ),
            'interest_income?': type('number').describe(
              'Income earned from interest-bearing investments and cash equivalents.',
            ),
            'net_income_loss_attributable_common_shareholders?': type('number').describe(
              'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
            ),
            'noncontrolling_interest?': type('number').describe(
              'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
            ),
            'operating_income?': type('number').describe(
              'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
            ),
            'other_income_expense?': type('number').describe(
              "Non-operating income and expenses not related to the company's core business operations.",
            ),
            'other_operating_expenses?': type('number').describe(
              'Operating expenses not classified in the main expense categories.',
            ),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The last date of the reporting period (formatted as YYYY-MM-DD).'),
            'preferred_stock_dividends_declared?': type('number').describe(
              'Dividends declared on preferred stock during the period.',
            ),
            'research_development?': type('number').describe(
              'Expenses incurred for research and development activities to create new products or improve existing ones.',
            ),
            'revenue?': type('number').describe(
              "Total revenue or net sales for the period, representing the company's gross income from operations.",
            ),
            'selling_general_administrative?': type('number').describe(
              'Expenses related to selling products and general administrative costs not directly tied to production.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            ),
            'timeframe?': type('string').describe(
              'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
            ),
            'total_operating_expenses?': type('number').describe(
              'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
            ),
            'total_other_income_expense?': type('number').describe(
              'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksFinancialsV1Ratios: oc
    .route({
      method: 'GET',
      path: '/stocks/financials/v1/ratios',
      tags: ['financials'],
      description:
        "A comprehensive financial ratios dataset providing key valuation, profitability, liquidity, and leverage metrics for public companies. Combines data from income statements, balance sheets, and cash flow statements with daily stock prices to calculate ratios on a daily basis. Uses trailing twelve months (TTM) data for income/cash flow metrics and quarterly data for balance sheet items. Fundamental data updates are applied starting from each filing's period end date. Market cap calculations use point-in-time shares outstanding for historical accuracy.",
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
        'cik?': type('string'),
        'cik.any_of?': type('string'),
        'cik.gt?': type('string'),
        'cik.gte?': type('string'),
        'cik.lt?': type('string'),
        'cik.lte?': type('string'),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'average_volume?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'average_volume.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'average_volume.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'average_volume.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'average_volume.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'market_cap?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'market_cap.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'market_cap.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'market_cap.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'market_cap.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'earnings_per_share?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'earnings_per_share.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'earnings_per_share.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'earnings_per_share.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'earnings_per_share.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_earnings?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_earnings.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_earnings.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_earnings.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_earnings.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_book?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_book.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_book.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_book.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_book.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_sales?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_sales.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_sales.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_sales.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_sales.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_cash_flow?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_cash_flow.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_cash_flow.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_cash_flow.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_cash_flow.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_free_cash_flow?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_free_cash_flow.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_free_cash_flow.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_free_cash_flow.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_to_free_cash_flow.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dividend_yield?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dividend_yield.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dividend_yield.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dividend_yield.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dividend_yield.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_assets?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_assets.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_assets.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_assets.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_assets.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_equity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_equity.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_equity.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_equity.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'return_on_equity.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'debt_to_equity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'debt_to_equity.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'debt_to_equity.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'debt_to_equity.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'debt_to_equity.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'current?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'current.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'current.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'current.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'current.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quick?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quick.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quick.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quick.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quick.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_sales?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_sales.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_sales.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_sales.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_sales.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_ebitda?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_ebitda.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_ebitda.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_ebitda.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ev_to_ebitda.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'enterprise_value?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'enterprise_value.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'enterprise_value.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'enterprise_value.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'enterprise_value.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_cash_flow?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_cash_flow.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_cash_flow.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_cash_flow.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_cash_flow.lte?': type('string').pipe((data, ctx) => {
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
            'average_volume?': type('number').describe(
              'Average trading volume over the last 30 trading days, providing context for liquidity.',
            ),
            'cash?': type('number').describe(
              'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
            ),
            'cik?': type('string').describe(
              'Central Index Key (CIK) number assigned by the SEC to identify the company.',
            ),
            'current?': type('number').describe(
              'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
            ),
            date: type('string').describe(
              'Date for which the ratios are calculated, representing the trading date with available price data.',
            ),
            'debt_to_equity?': type('number').describe(
              "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
            ),
            'dividend_yield?': type('number').describe(
              'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
            ),
            'earnings_per_share?': type('number').describe(
              'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
            ),
            'enterprise_value?': type('number').describe(
              'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
            ),
            'ev_to_ebitda?': type('number').describe(
              'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
            ),
            'ev_to_sales?': type('number').describe(
              'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
            ),
            'free_cash_flow?': type('number').describe(
              'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
            ),
            'market_cap?': type('number').describe(
              'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
            ),
            price: type('number').describe(
              'Stock price used in ratio calculations, typically the closing price for the given date.',
            ),
            'price_to_book?': type('number').describe(
              'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
            ),
            'price_to_cash_flow?': type('number').describe(
              'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
            ),
            'price_to_earnings?': type('number').describe(
              'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
            ),
            'price_to_free_cash_flow?': type('number').describe(
              'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
            ),
            'price_to_sales?': type('number').describe(
              'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
            ),
            'quick?': type('number').describe(
              'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
            ),
            'return_on_assets?': type('number').describe(
              'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
            ),
            'return_on_equity?': type('number').describe(
              "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
            ),
            ticker: type('string').describe('Stock ticker symbol for the company.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksInsidersVXActivity: oc
    .route({
      method: 'GET',
      path: '/stocks/insiders/vX/activity',
      tags: ['reference'],
      description:
        "Daily insider trading activity per issuer: open-market purchases and sales by directors, officers, and 10%+ shareholders, summed per issuer and transaction date from SEC Forms 4 and 5. Sum rows over a date range to build a rolling window of net insider buying or selling. Only purchases and sales of non-derivative securities count; grants, exercises, tax withholding, and gifts do not. Each transaction is counted once even when several reporting owners filed it jointly. Transactions replaced by a later amendment are excluded, and only transactions that could have been executed in the market are counted: the filed price is within 10% of the issuer's common-stock range on the transaction date, the size is at most 25% of the issuer's shares outstanding, and purchases are at most 10 times (sales 100 times) that day's consolidated volume. That excludes filer errors and bogus filings (an aggregate price entered as per-share, impossible share counts) and limits coverage to issuers with a listed common stock and a market price that day. A transaction reported by several affiliated entities, in one filing or several, is counted once. The underlying filings are available from the Form 4 and Form 5 endpoints.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'issuer_cik?': type('string'),
        'issuer_cik.any_of?': type('string'),
        'transaction_date?': type('string'),
        'transaction_date.gt?': type('string'),
        'transaction_date.gte?': type('string'),
        'transaction_date.lt?': type('string'),
        'transaction_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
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
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filings.',
            ),
            'last_filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
            ),
            net_shares: type('number').describe('Shares purchased minus shares sold.'),
            net_value: type('number').describe('Value purchased minus value sold in USD.'),
            planned_purchase_value: type('number').describe(
              'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
            ),
            planned_sale_value: type('number').describe(
              'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
            ),
            purchase_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of open-market purchase transactions.'),
            purchase_shares: type('number').describe('Shares purchased.'),
            purchase_value: type('number').describe('Value of shares purchased in USD.'),
            purchaser_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of distinct insiders who purchased.'),
            sale_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of open-market sale transactions.'),
            sale_shares: type('number').describe('Shares sold.'),
            sale_value: type('number').describe('Value of shares sold in USD.'),
            seller_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of distinct insiders who sold.'),
            'tickers?': type('string[]').describe(
              'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the transactions (formatted as YYYY-MM-DD).'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksInsidersVXHoldings: oc
    .route({
      method: 'GET',
      path: '/stocks/insiders/vX/holdings',
      tags: ['reference'],
      description:
        "Insiders of each issuer: one row per reporting owner per issuer, from every SEC Form 3, 4, and 5 filing, with the shares they hold. Use it to see who the insiders of a company are and how much each owns, or to find the CIK of a director, officer, or 10%+ shareholder and then query the Form 4 endpoint by owner_cik for their filings across issuers. Name, roles, and title reflect the owner's most recent filing for that issuer. Share totals sum the latest reported balance of each of the owner's non-derivative positions (direct holdings and each trust, LLC, or family vehicle); see position_count and oldest_position_date for how fresh the sum is.",
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'tickers?': type('string'),
        'tickers.all_of?': type('string'),
        'tickers.any_of?': type('string'),
        'issuer_cik?': type('string'),
        'issuer_cik.any_of?': type('string'),
        'owner_cik?': type('string'),
        'owner_cik.any_of?': type('string'),
        'last_filing_date?': type('string'),
        'last_filing_date.gt?': type('string'),
        'last_filing_date.gte?': type('string'),
        'last_filing_date.lt?': type('string'),
        'last_filing_date.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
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
            filing_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of Form 3, 4, and 5 filings by the owner for this issuer.'),
            'first_filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the most recent filing.',
            ),
            'last_filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
            ),
            'officer_title?': type('string').describe(
              'Title of the officer in the most recent filing, if the reporting owner is an officer.',
            ),
            'oldest_position_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
            ),
            'ownership_pct?': type('number').describe(
              "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
            ),
            'position_count?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
              ),
            'roles?': type('string[]').describe(
              'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
            ),
            'shares_owned?': type('number').describe(
              "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
            ),
            'shares_owned_direct?': type('number').describe(
              "Shares held directly, in the owner's own name.",
            ),
            'shares_owned_indirect?': type('number').describe(
              'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
            ),
            'tickers?': type('string[]').describe(
              "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksTaxonomiesVXDisclosures: oc
    .route({
      method: 'GET',
      path: '/stocks/taxonomies/vX/disclosures',
      tags: ['reference'],
      description:
        'The complete list of 8-K disclosure classifications used in the 8-K disclosures endpoint.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'taxonomy?': type('string'),
        'taxonomy.any_of?': type('string'),
        'taxonomy.gt?': type('string'),
        'taxonomy.gte?': type('string'),
        'taxonomy.lt?': type('string'),
        'taxonomy.lte?': type('string'),
        'primary_category?': type('string'),
        'primary_category.any_of?': type('string'),
        'primary_category.gt?': type('string'),
        'primary_category.gte?': type('string'),
        'primary_category.lt?': type('string'),
        'primary_category.lte?': type('string'),
        'secondary_category?': type('string'),
        'secondary_category.any_of?': type('string'),
        'secondary_category.gt?': type('string'),
        'secondary_category.gte?': type('string'),
        'secondary_category.lt?': type('string'),
        'secondary_category.lte?': type('string'),
        'tertiary_category?': type('string'),
        'tertiary_category.any_of?': type('string'),
        'tertiary_category.gt?': type('string'),
        'tertiary_category.gte?': type('string'),
        'tertiary_category.lt?': type('string'),
        'tertiary_category.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'description?': type('string').describe(
              'Detailed explanation of what the disclosure category covers, including typical examples.',
            ),
            'primary_category?': type('string').describe('Top-level disclosure category.'),
            'secondary_category?': type('string').describe('Mid-level disclosure category.'),
            taxonomy: type('string').describe(
              "Taxonomy version that defines this classification (e.g., '1.0').",
            ),
            'tertiary_category?': type('string').describe('Most specific disclosure category.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksTaxonomiesVXRiskFactors: oc
    .route({
      method: 'GET',
      path: '/stocks/taxonomies/vX/risk-factors',
      tags: ['reference'],
      description:
        'The complete list of risk factor classifications used in the risk factors endpoint.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'taxonomy?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'taxonomy.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'taxonomy.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'taxonomy.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'taxonomy.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'primary_category?': type('string'),
        'primary_category.any_of?': type('string'),
        'primary_category.gt?': type('string'),
        'primary_category.gte?': type('string'),
        'primary_category.lt?': type('string'),
        'primary_category.lte?': type('string'),
        'secondary_category?': type('string'),
        'secondary_category.any_of?': type('string'),
        'secondary_category.gt?': type('string'),
        'secondary_category.gte?': type('string'),
        'secondary_category.lt?': type('string'),
        'secondary_category.lte?': type('string'),
        'tertiary_category?': type('string'),
        'tertiary_category.any_of?': type('string'),
        'tertiary_category.gt?': type('string'),
        'tertiary_category.gte?': type('string'),
        'tertiary_category.lt?': type('string'),
        'tertiary_category.lte?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'description?': type('string').describe(
              'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
            ),
            'primary_category?': type('string').describe('Top-level risk category'),
            'secondary_category?': type('string').describe('Mid-level risk category'),
            taxonomy: type('number').describe(
              "Version identifier (e.g., '1.0', '1.1') for the taxonomy",
            ),
            'tertiary_category?': type('string').describe('Most specific risk classification'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksV1Dividends: oc
    .route({
      method: 'GET',
      path: '/stocks/v1/dividends',
      tags: ['us_stocks_reference'],
      description:
        'Contains historical dividend payment records for US stocks with split-adjusted amounts and historical adjustment factors for price normalization.',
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
        'ex_dividend_date?': type('string'),
        'ex_dividend_date.gt?': type('string'),
        'ex_dividend_date.gte?': type('string'),
        'ex_dividend_date.lt?': type('string'),
        'ex_dividend_date.lte?': type('string'),
        'frequency?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'distribution_type?': type(
          "'recurring' | 'special' | 'supplemental' | 'irregular' | 'unknown'",
        ),
        'distribution_type.any_of?': type(
          "'recurring' | 'special' | 'supplemental' | 'irregular' | 'unknown'",
        ),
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
            'cash_amount?': type('number').describe(
              'Original dividend amount per share in the specified currency',
            ),
            'currency?': type('string').describe(
              'Currency code for the dividend payment (e.g., USD, CAD)',
            ),
            'declaration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the company officially announced the dividend'),
            distribution_type: type('string').describe(
              "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
            ),
            'ex_dividend_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the stock begins trading without the dividend value'),
            'frequency?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
              ),
            'historical_adjustment_factor?': type('number').describe(
              "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
            ),
            'id?': type('string').describe('Unique identifier for each dividend record'),
            'pay_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the dividend payment is distributed to shareholders'),
            'record_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date when shareholders must be on record to be eligible for the dividend payment',
            ),
            'split_adjusted_cash_amount?': type('number').describe(
              'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
            ),
            'ticker?': type('string').describe('Stock symbol for the company issuing the dividend'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksV1Exchanges: oc
    .route({
      method: 'GET',
      path: '/stocks/v1/exchanges',
      tags: ['us_stocks_all'],
      description:
        'US stock exchanges, trading venues, and reporting facilities including exchanges (NYSE, Nasdaq), Trade Reporting Facilities (TRF), Securities Information Processors (SIP), and OTC Reporting Facilities (ORF) for equity trading.',
      successDescription: 'A list of results.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'acronym?': type('string').describe(
              'Short acronym or abbreviation (may be null for some venues).',
            ),
            id: type('string').describe('Numeric identifier for the trading venue or exchange.'),
            locale: type('string').describe('Geographic location code.'),
            'mic?': type('string').describe(
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
            ),
            name: type('string').describe(
              'Full official name of the exchange, trading venue, or reporting facility.',
            ),
            'operating_mic?': type('string').describe(
              'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
            ),
            'participant_id?': type('string').describe(
              'Single-character participant identifier used in market data feeds and trade reporting.',
            ),
            type: type('string').describe(
              "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
            ),
            'url?': type('string').describe(
              'Official website URL of the organization operating the venue.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksV1ShortInterest: oc
    .route({
      method: 'GET',
      path: '/stocks/v1/short-interest',
      tags: ['reference'],
      description:
        'Comprehensive FINRA short interest data that tracks the short selling metrics for securities on a specific settlement date.',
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
        'days_to_cover?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'days_to_cover.any_of?': type('string'),
        'days_to_cover.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'days_to_cover.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'days_to_cover.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'days_to_cover.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'settlement_date?': type('string'),
        'settlement_date.any_of?': type('string'),
        'settlement_date.gt?': type('string'),
        'settlement_date.gte?': type('string'),
        'settlement_date.lt?': type('string'),
        'settlement_date.lte?': type('string'),
        'avg_daily_volume?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.any_of?': type('string'),
        'avg_daily_volume.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
            avg_daily_volume: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
              ),
            days_to_cover: type('number').describe(
              'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
            ),
            settlement_date: type('string').describe(
              'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
            ),
            'short_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total number of shares that have been sold short but have not yet been covered or closed out.',
              ),
            'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksV1ShortVolume: oc
    .route({
      method: 'GET',
      path: '/stocks/v1/short-volume',
      tags: ['reference'],
      description:
        'Contains short selling volume for different stock tickers, capturing total trading volume, short sale details, and breakdown by different trading platforms.',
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
        'date?': type('string'),
        'date.any_of?': type('string'),
        'date.gt?': type('string'),
        'date.gte?': type('string'),
        'date.lt?': type('string'),
        'date.lte?': type('string'),
        'short_volume_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'short_volume_ratio.any_of?': type('string'),
        'short_volume_ratio.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'short_volume_ratio.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'short_volume_ratio.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'short_volume_ratio.lte?': type('string').pipe((data, ctx) => {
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
            'adf_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
              ),
            'adf_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume reported via ADF that was marked as exempt.'),
            date: type('string').describe(
              'The date of trade activity reported in the format YYYY-MM-DD',
            ),
            'exempt_volume?': type('number').describe(
              'Portion of short volume that was marked as exempt from regulation SHO.',
            ),
            'nasdaq_carteret_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
              ),
            'nasdaq_carteret_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume from Nasdaq Carteret that was marked as exempt.'),
            'nasdaq_chicago_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
              ),
            'nasdaq_chicago_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume from Nasdaq Chicago that was marked as exempt.'),
            'non_exempt_volume?': type('number').describe(
              'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
            ),
            'nyse_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume reported from NYSE facilities, excluding exempt volume.'),
            'nyse_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume from NYSE facilities that was marked as exempt.'),
            'short_volume?': type('number').describe(
              'Total number of shares sold short across all venues for the ticker on the given date.',
            ),
            'short_volume_ratio?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
              ),
            'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
            'total_volume?': type('number').describe(
              'Total reported volume across all venues for the ticker on the given date.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksV1Splits: oc
    .route({
      method: 'GET',
      path: '/stocks/v1/splits',
      tags: ['us_stocks_reference'],
      description:
        'Contains historical stock split and reverse split events for US equities with historical adjustment factors for price normalization.',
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
        'execution_date?': type('string'),
        'execution_date.gt?': type('string'),
        'execution_date.gte?': type('string'),
        'execution_date.lt?': type('string'),
        'execution_date.lte?': type('string'),
        'adjustment_type?': type("'forward_split' | 'reverse_split' | 'stock_dividend'"),
        'adjustment_type.any_of?': type("'forward_split' | 'reverse_split' | 'stock_dividend'"),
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
            adjustment_type: type('string').describe(
              'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
            ),
            'execution_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
            ),
            'historical_adjustment_factor?': type('number').describe(
              'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
            ),
            'id?': type('string').describe('Unique identifier for each stock split event'),
            'split_from?': type('number').describe('Denominator of the split ratio (old shares)'),
            'split_to?': type('number').describe('Numerator of the split ratio (new shares)'),
            'ticker?': type('string').describe(
              'Stock symbol for the company that executed the split',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getStocksVXFloat: oc
    .route({
      method: 'GET',
      path: '/stocks/vX/float',
      tags: ['reference'],
      description:
        'Contains free float data for US-listed securities, showing the most recent available number of shares available for public trading and the percentage of total shares outstanding.',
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
        'free_float_percent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_float_percent.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_float_percent.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_float_percent.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'free_float_percent.lte?': type('string').pipe((data, ctx) => {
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
            'effective_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The effective date of the free float measurement.'),
            'free_float?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
              ),
            'free_float_percent?': type('number').describe(
              'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
            ),
            'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getTmxV1CorporateEvents: oc
    .route({
      method: 'GET',
      path: '/tmx/v1/corporate-events',
      tags: ['tmx'],
      description:
        'Contains corporate events and announcements for publicly traded companies, including earnings releases, conferences, dividends, and business updates sourced from TMX.',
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
        'type?': type('string'),
        'type.any_of?': type('string'),
        'type.gt?': type('string'),
        'type.gte?': type('string'),
        'type.lt?': type('string'),
        'type.lte?': type('string'),
        'status?': type('string'),
        'status.any_of?': type('string'),
        'status.gt?': type('string'),
        'status.gte?': type('string'),
        'status.lt?': type('string'),
        'status.lte?': type('string'),
        'ticker?': type('string'),
        'ticker.any_of?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.lte?': type('string'),
        'isin?': type('string'),
        'isin.any_of?': type('string'),
        'isin.gt?': type('string'),
        'isin.gte?': type('string'),
        'isin.lt?': type('string'),
        'isin.lte?': type('string'),
        'trading_venue?': type('string'),
        'trading_venue.any_of?': type('string'),
        'trading_venue.gt?': type('string'),
        'trading_venue.gte?': type('string'),
        'trading_venue.lt?': type('string'),
        'trading_venue.lte?': type('string'),
        'tmx_company_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_record_id?': type('string'),
        'tmx_record_id.any_of?': type('string'),
        'tmx_record_id.gt?': type('string'),
        'tmx_record_id.gte?': type('string'),
        'tmx_record_id.lt?': type('string'),
        'tmx_record_id.lte?': type('string'),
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
            'company_name?': type('string').describe('Full name of the company.'),
            'date?': type('string').describe(
              'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
            ),
            'isin?': type('string').describe(
              "Standard international identifier for the company's common stock.",
            ),
            'name?': type('string').describe('Name or title of the event.'),
            'status?': type('string').describe(
              'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
            ),
            'ticker?': type('string').describe("The company's stock symbol."),
            'tmx_company_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Unique numeric identifier for the company used by TMX.'),
            'tmx_record_id?': type('string').describe(
              'The unique alphanumeric identifier for the event record used by TMX.',
            ),
            'trading_venue?': type('string').describe(
              "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
            ),
            'type?': type('string').describe(
              'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
            ),
            'url?': type('string').describe(
              'URL linking to the primary public source of the event announcement, if available.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getV1ConversionFromTo: oc
    .route({
      method: 'GET',
      path: '/v1/conversion/{from}/{to}',
      tags: ['fx:conversion'],
      summary: 'Real-time Currency Conversion',
      description:
        'Get currency conversions using the latest market conversion rates. Note than you can convert in both directions. For example USD to CAD or CAD to USD.',
      successDescription:
        'The last tick for this currency pair, plus the converted amount for the requested amount.',
    })
    .input(
      type({
        from: type('string'),
        to: type('string'),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'precision?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3 | 4'),
      }),
    )
    .output(
      type({
        converted: type('number').describe('The result of the conversion.'),
        from: type('string').describe('The "from" currency symbol.'),
        initialAmount: type('number').describe('The amount to convert.'),
        'last?': type({
          ask: type('number').describe('The ask price.'),
          bid: type('number').describe('The bid price.'),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
        }).describe('Contains the requested quote data for the specified forex currency pair.'),
        request_id: type('string').describe('A request id assigned by the server.'),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
        to: type('string').describe('The "to" currency symbol.'),
      }),
    ),
  getV1HistoricCryptoFromToDate: oc
    .route({
      method: 'GET',
      path: '/v1/historic/crypto/{from}/{to}/{date}',
      tags: ['crypto:trades'],
      summary: 'Historic Crypto Trades',
      description: 'Get historic trade ticks for a cryptocurrency pair.\n',
      successDescription: 'An array of crypto trade ticks.',
    })
    .input(
      type({
        from: type('string'),
        to: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(type('string').describe("The status of this request's response.")).and(
        type({
          day: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date that was evaluated from the request.'),
          map: type({}).describe('A map for shortened result keys.'),
          msLatency: type('number.integer').describe(
            'The milliseconds of latency for the query results.',
          ),
          symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
          ticks: type(
            type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number').describe('The size of a trade (also known as volume).\n'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              x: type('number.integer').describe(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            }),
          ).array(),
        }),
      ),
    ),
  getV1HistoricForexFromToDate: oc
    .route({
      method: 'GET',
      path: '/v1/historic/forex/{from}/{to}/{date}',
      tags: ['fx:trades'],
      summary: 'Historic Forex Ticks',
      description: 'Get historic ticks for a forex currency pair.\n',
      successDescription: 'An array of forex ticks',
    })
    .input(
      type({
        from: type('string'),
        to: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          day: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date that was evaluated from the request.'),
          map: type({}).describe('A map for shortened result keys.'),
          msLatency: type('number.integer').describe(
            'The milliseconds of latency for the query results.',
          ),
          pair: type('string').describe('The currency pair that was evaluated from the request.'),
          ticks: type(
            type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            }),
          ).array(),
        }),
      ),
    ),
  getV1IndicatorsEmaCryptoTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/ema/{cryptoTicker}',
      tags: ['crypto:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      successDescription: 'Exponential Moving Average (EMA) data for each period.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsEmaFxTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/ema/{fxTicker}',
      tags: ['fx:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      successDescription: 'Exponential Moving Average (EMA) data for each period.',
    })
    .input(
      type({
        fxTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsEmaIndicesTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/ema/{indicesTicker}',
      tags: ['indices:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      successDescription: 'Exponential Moving Average (EMA) data for each period.',
    })
    .input(
      type({
        indicesTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsEmaOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/ema/{optionsTicker}',
      tags: ['options:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      successDescription: 'Exponential Moving Average (EMA) data for each period.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsEmaStockTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/ema/{stockTicker}',
      tags: ['stocks:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      successDescription: 'Exponential Moving Average (EMA) data for each period.',
    })
    .input(
      type({
        stockTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsMacdCryptoTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/macd/{cryptoTicker}',
      tags: ['crypto:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsMacdFxTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/macd/{fxTicker}',
      tags: ['fx:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
    })
    .input(
      type({
        fxTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsMacdIndicesTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/macd/{indicesTicker}',
      tags: ['indices:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
      successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
    })
    .input(
      type({
        indicesTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsMacdOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/macd/{optionsTicker}',
      tags: ['options:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
      successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsMacdStockTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/macd/{stockTicker}',
      tags: ['stocks:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
    })
    .input(
      type({
        stockTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsRsiCryptoTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/rsi/{cryptoTicker}',
      tags: ['crypto:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      successDescription: 'Relative strength index data for each period.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsRsiFxTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/rsi/{fxTicker}',
      tags: ['fx:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      successDescription: 'Relative strength index data for each period.',
    })
    .input(
      type({
        fxTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsRsiIndicesTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/rsi/{indicesTicker}',
      tags: ['indices:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      successDescription: 'Relative Strength Index (RSI) data for each period.',
    })
    .input(
      type({
        indicesTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsRsiOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/rsi/{optionsTicker}',
      tags: ['options:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      successDescription: 'Relative Strength Index (RSI) data for each period.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsRsiStockTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/rsi/{stockTicker}',
      tags: ['stocks:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      successDescription: 'Relative strength Index data for each period.',
    })
    .input(
      type({
        stockTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsSmaCryptoTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/sma/{cryptoTicker}',
      tags: ['crypto:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      successDescription: 'Simple Moving Average (SMA) data for each period.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsSmaFxTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/sma/{fxTicker}',
      tags: ['fx:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      successDescription: 'Simple Moving Average (SMA) data for each period.',
    })
    .input(
      type({
        fxTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsSmaIndicesTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/sma/{indicesTicker}',
      tags: ['indices:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      successDescription: 'Simple Moving Average (SMA) data for each period.',
    })
    .input(
      type({
        indicesTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsSmaOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/sma/{optionsTicker}',
      tags: ['options:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      successDescription: 'Simple Moving Average (SMA) data for each period.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1IndicatorsSmaStockTicker: oc
    .route({
      method: 'GET',
      path: '/v1/indicators/sma/{stockTicker}',
      tags: ['stocks:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      successDescription: 'Simple Moving Average (SMA) data for each period.',
    })
    .input(
      type({
        stockTicker: type('string'),
        'timestamp?': type('string'),
        'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': type("'open' | 'high' | 'low' | 'close'"),
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV1LastCryptoFromTo: oc
    .route({
      method: 'GET',
      path: '/v1/last/crypto/{from}/{to}',
      tags: ['crypto:last:trade'],
      summary: 'Last Trade for a Crypto Pair',
      description: 'Get the last trade tick for a cryptocurrency pair.',
      successDescription: 'The last tick for this currency pair.',
    })
    .input(type({ from: type('string'), to: type('string') }))
    .output(
      type({
        'last?': type({
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            ),
          exchange: type('number.integer').describe(
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
          ),
          price: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          size: type('number').describe('The size of a trade (also known as volume).'),
          timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
        }).describe('Contains the requested trade data for the specified cryptocurrency pair.'),
        request_id: type('string').describe('A request id assigned by the server.'),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      }),
    ),
  getV1LastQuoteCurrenciesFromTo: oc
    .route({
      method: 'GET',
      path: '/v1/last_quote/currencies/{from}/{to}',
      tags: ['fx:last:quote'],
      summary: 'Last Quote for a Currency Pair',
      description: 'Get the last quote tick for a forex currency pair.',
      successDescription: 'The last quote tick for this currency pair.',
    })
    .input(type({ from: type('string'), to: type('string') }))
    .output(
      type({
        'last?': type({
          ask: type('number').describe('The ask price.'),
          bid: type('number').describe('The bid price.'),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
        }).describe('Contains the requested quote data for the specified forex currency pair.'),
        request_id: type('string').describe('A request id assigned by the server.'),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      }),
    ),
  getV1MarketstatusNow: oc
    .route({
      method: 'GET',
      path: '/v1/marketstatus/now',
      tags: ['reference:stocks:market'],
      summary: 'Market Status',
      description: 'Get the current trading status of the exchanges and overall financial markets.',
    })
    .output(
      type({
        'afterHours?': type('boolean').describe(
          'Whether or not the market is in post-market hours.',
        ),
        'currencies?': type({
          'crypto?': type('string').describe('The status of the crypto market.'),
          'fx?': type('string').describe('The status of the forex market.'),
        }).describe('Contains the status of various currency markets.'),
        'earlyHours?': type('boolean').describe(
          'Whether or not the market is in pre-market hours.',
        ),
        'exchanges?': type({
          'nasdaq?': type('string').describe('The status of the Nasdaq market.'),
          'nyse?': type('string').describe('The status of the NYSE market.'),
          'otc?': type('string').describe('The status of the OTC market.'),
        }).describe('Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).'),
        'indicesGroups?': type({
          'cccy?': type('string').describe(
            'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
          ),
          'cgi?': type('string').describe(
            'The status of Cboe Global Indices ("CGI") trading hours.',
          ),
          'dow_jones?': type('string').describe('The status of Dow Jones indices trading hours'),
          'ftse_russell?': type('string').describe(
            'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
          ),
          'msci?': type('string').describe(
            'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
          ),
          'mstar?': type('string').describe(
            'The status of Morningstar ("MSTAR") indices trading hours.',
          ),
          'mstarc?': type('string').describe(
            'The status of Morningstar Customer ("MSTARC") indices trading hours.',
          ),
          'nasdaq?': type('string').describe(
            'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
          ),
          's_and_p?': type('string').describe(
            'The status of Standard & Poor\'s ("S&P") indices trading hours.',
          ),
          'societe_generale?': type('string').describe(
            'The status of Societe Generale indices trading hours.',
          ),
        }).describe('Contains the status of various index groups (e.g., MSCI, FTSE Russell).'),
        'market?': type('string').describe('The status of the market as a whole.'),
        'overnight?': type('boolean').describe(
          'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
        ),
        'serverTime?': type('string').describe(
          'The current time of the server, returned as a date-time in RFC3339 format.',
        ),
      }),
    ),
  getV1MarketstatusUpcoming: oc
    .route({
      method: 'GET',
      path: '/v1/marketstatus/upcoming',
      tags: ['reference:stocks:market'],
      summary: 'Market Holidays',
      description: 'Get upcoming market holidays and their open/close times.',
    })
    .output(
      type(
        type({
          'close?': type('string').describe(
            "The market close time on the holiday (if it's not closed).",
          ),
          'date?': type('string').describe('The date of the holiday.'),
          'exchange?': type('string').describe('Which market the record is for.'),
          'name?': type('string').describe('The name of the holiday.'),
          'open?': type('string').describe(
            "The market open time on the holiday (if it's not closed).",
          ),
          'status?': type('string').describe('The status of the market on the holiday.'),
        }),
      ).array(),
    ),
  getV1OpenCloseCryptoFromToDate: oc
    .route({
      method: 'GET',
      path: '/v1/open-close/crypto/{from}/{to}/{date}',
      tags: ['crypto:open-close'],
      summary: 'Daily Open/Close',
      description: 'Get the open, close prices of a cryptocurrency symbol on a certain day.\n',
      successDescription: 'The open/close of this symbol.',
    })
    .input(
      type({
        from: type('string'),
        to: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        close: type('number').describe('The close price for the symbol in the given time period.'),
        closingTrades: type(
          type({
            c: type(type('number.integer').describe('The condition code.'))
              .array()
              .describe(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            i: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
            p: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
            s: type('number').describe('The size of a trade (also known as volume).\n'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            x: type('number.integer').describe(
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        day: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date requested.'),
        isUTC: type('boolean').describe('Whether or not the timestamps are in UTC timezone.'),
        open: type('number').describe('The open price for the symbol in the given time period.'),
        openTrades: type(
          type({
            c: type(type('number.integer').describe('The condition code.'))
              .array()
              .describe(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            i: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
            p: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
            s: type('number').describe('The size of a trade (also known as volume).\n'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            x: type('number.integer').describe(
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      }),
    ),
  getV1OpenCloseIndicesTickerDate: oc
    .route({
      method: 'GET',
      path: '/v1/open-close/{indicesTicker}/{date}',
      tags: ['stocks:open-close'],
      summary: 'Daily Open/Close',
      description:
        'Get the open, close and afterhours values of a index symbol on a certain date.\n',
      successDescription: 'The open/close of this stock symbol.',
    })
    .input(type({ indicesTicker: type('string'), date: type('string') }))
    .output(
      type({
        'afterHours?': type('number').describe(
          'The close value of the ticker symbol in after hours trading.',
        ),
        close: type('number').describe('The close value for the symbol in the given time period.'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The requested date.'),
        high: type('number').describe('The highest value for the symbol in the given time period.'),
        low: type('number').describe('The lowest value for the symbol in the given time period.'),
        open: type('number').describe('The open value for the symbol in the given time period.'),
        'preMarket?': type('number').describe(
          'The open value of the ticker symbol in pre-market trading.',
        ),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The exchange symbol that this item is traded under.'),
      }),
    ),
  getV1OpenCloseOptionsTickerDate: oc
    .route({
      method: 'GET',
      path: '/v1/open-close/{optionsTicker}/{date}',
      tags: ['options:open-close'],
      summary: 'Daily Open/Close',
      description:
        'Get the open, close and afterhours prices of an options contract on a certain date.\n',
      successDescription: 'The open/close of this stock symbol.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'afterHours?': type('number').describe(
          'The close price of the ticker symbol in after hours trading.',
        ),
        close: type('number').describe('The close price for the symbol in the given time period.'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The requested date.'),
        high: type('number').describe('The highest price for the symbol in the given time period.'),
        low: type('number').describe('The lowest price for the symbol in the given time period.'),
        open: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        'preMarket?': type('number').describe(
          'The open price of the ticker symbol in pre-market trading.',
        ),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The exchange symbol that this item is traded under.'),
        volume: type('number').describe(
          'The trading volume of the symbol in the given time period.',
        ),
      }),
    ),
  getV1OpenCloseStocksTickerDate: oc
    .route({
      method: 'GET',
      path: '/v1/open-close/{stocksTicker}/{date}',
      tags: ['stocks:open-close'],
      summary: 'Daily Open/Close',
      description:
        'Get the open, close and afterhours prices of a stock symbol on a certain date.\n',
      successDescription: 'The open/close of this stock symbol.',
    })
    .input(
      type({
        stocksTicker: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'afterHours?': type('number').describe(
          'The close price of the ticker symbol in after hours trading.',
        ),
        close: type('number').describe('The close price for the symbol in the given time period.'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The requested date.'),
        high: type('number').describe('The highest price for the symbol in the given time period.'),
        low: type('number').describe('The lowest price for the symbol in the given time period.'),
        open: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        'preMarket?': type('number').describe(
          'The open price of the ticker symbol in pre-market trading.',
        ),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The exchange symbol that this item is traded under.'),
        volume: type('number').describe(
          'The trading volume of the symbol in the given time period.',
        ),
      }),
    ),
  getV1ReferenceIpos: oc
    .route({
      method: 'GET',
      path: '/v1/reference/ipos',
      tags: ['us_stocks_reference'],
      description:
        'Contains comprehensive data about Initial Public Offerings (IPOs) and direct listings for US stocks, tracking both historical and pending offerings with detailed pricing, share, and timing information.',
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
        'listing_date?': type('string'),
        'listing_date.gt?': type('string'),
        'listing_date.gte?': type('string'),
        'listing_date.lt?': type('string'),
        'listing_date.lte?': type('string'),
        'ipo_status?': type(
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        ),
        'ipo_status.any_of?': type(
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
            'announced_date?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The date when the IPO event was announced.'),
            'currency_code?': type('string').describe('Underlying currency of the security.'),
            'final_issue_price?': type('number').describe(
              'The price set by the company and its underwriters before the IPO goes live.',
            ),
            'highest_offer_price?': type('number').describe(
              'The highest price within the IPO price range that the company might use to price the shares.',
            ),
            'ipo_status?': type('string').describe('The status of the IPO.'),
            'isin?': type('string').describe(
              'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
            ),
            'issuer_name?': type('string').describe('Name of issuer.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The date when the IPO event was last modified.'),
            'listing_date?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('First trading date for the newly listed entity.'),
            'lot_size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The minimum number of shares that an investor may apply for during an IPO.',
              ),
            'lowest_offer_price?': type('number').describe(
              'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
            ),
            'max_shares_offered?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The upper limit of the shares that the company is offering to investors.'),
            'min_shares_offered?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The lower limit of shares that the company is willing to sell in the IPO.',
              ),
            'primary_exchange?': type('string').describe(
              'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
            ),
            'security_description?': type('string').describe(
              'A brief description of the security. e.g. Class A Shares',
            ),
            'security_type?': type('string').describe(
              'The classification of the stock. For example, CS stands for Common Stock.',
            ),
            'shares_outstanding?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total number of shares that the company has issued and are held by investors.',
              ),
            'ticker?': type('string').describe('The ticker symbol of the IPO event.'),
            'total_offer_size?': type('number').describe(
              'The total amount raised by the company for IPO.',
            ),
            'us_code?': type('string').describe(
              'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    ),
  getV1ReferenceSecFilings: oc
    .route({
      method: 'GET',
      path: '/v1/reference/sec/filings',
      tags: ['reference:sec:filings'],
      summary: 'SEC Filings',
      description: 'List filings',
      successDescription: 'FIXME',
    })
    .input(
      type({
        'type?': type("'10-K' | '10-Q'").describe('Filing Type'),
        'filing_date?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'period_of_report_date?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'has_xbrl?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'entities.company_data.name?': type('string'),
        'entities.company_data.cik?': type('string').describe('Central Index Key (CIK) Number'),
        'entities.company_data.ticker?': type('string').describe('Ticker'),
        'entities.company_data.sic?': type('string').describe(
          'Standard Industrial Classification (SIC)',
        ),
        'filing_date.gte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.gt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.lte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.lt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'period_of_report_date.gte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.gt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.lte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.lt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'entities.company_data.name.search?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type("'filing_date' | 'period_of_report_date'"),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next_url?': 'string',
        request_id: 'string',
        results: type(
          type({
            'acceptance_datetime?': type('string').describe(
              'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
            ),
            accession_number: type('string').describe('Filing Accession Number'),
            entities: type(
              type({
                'company_data?': type({
                  cik: type('string').describe('Central Index Key (CIK) Number'),
                  name: 'string',
                  sic: type('string').describe('Standard Industrial Classification (SIC)'),
                  'ticker?': type('string').describe('Ticker'),
                }),
                relation: type("'filer'").describe('Relationship of this entity to the filing.'),
              }).describe('A filing entity (e.g. the document filer).'),
            )
              .array()
              .describe('Entities related to the filing (e.g. the document filers).'),
            files_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of files associated with the filing.'),
            filing_date: type('string')
              .and(/^[0-9]{8}$/)
              .describe('The date when the filing was filed in YYYYMMDD format.'),
            id: type('string').describe('Unique identifier for the filing.'),
            period_of_report_date: type('string')
              .and(/^[0-9]{8}$/)
              .describe('The period of report for the filing in YYYYMMDD format.'),
            source_url: type('string.url').describe(
              'The source URL is a link back to the upstream source for this filing\ndocument.',
            ),
            type: type("'10-K' | '10-Q'").describe('Filing Type'),
            download_url: 'unknown',
          }),
        ).array(),
        status: 'string',
      }),
    ),
  getV1ReferenceSecFilingsFilingId: oc
    .route({
      method: 'GET',
      path: '/v1/reference/sec/filings/{filing_id}',
      tags: ['reference:sec:filing'],
      summary: 'SEC Filing',
      description: 'Get filing',
      successDescription: 'FIXME',
    })
    .input(type({ filing_id: type('string').describe('Unique identifier for the filing.') }))
    .output(
      type({
        'results?': type({
          'acceptance_datetime?': type('string').describe(
            'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          ),
          accession_number: type('string').describe('Filing Accession Number'),
          entities: type(
            type({
              'company_data?': type({
                cik: type('string').describe('Central Index Key (CIK) Number'),
                name: 'string',
                sic: type('string').describe('Standard Industrial Classification (SIC)'),
                'ticker?': type('string').describe('Ticker'),
              }),
              relation: type("'filer'").describe('Relationship of this entity to the filing.'),
            }).describe('A filing entity (e.g. the document filer).'),
          )
            .array()
            .describe('Entities related to the filing (e.g. the document filers).'),
          files_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of files associated with the filing.'),
          filing_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The date when the filing was filed in YYYYMMDD format.'),
          id: type('string').describe('Unique identifier for the filing.'),
          period_of_report_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The period of report for the filing in YYYYMMDD format.'),
          source_url: type('string.url').describe(
            'The source URL is a link back to the upstream source for this filing\ndocument.',
          ),
          type: type("'10-K' | '10-Q'").describe('Filing Type'),
          download_url: 'unknown',
        }),
      }),
    ),
  getV1ReferenceSecFilingsFilingIdFiles: oc
    .route({
      method: 'GET',
      path: '/v1/reference/sec/filings/{filing_id}/files',
      tags: ['reference:sec:filing:files'],
      summary: 'SEC Filing Files',
      description: 'List filing files',
      successDescription: 'FIXME',
    })
    .input(
      type({
        filing_id: type('string').describe('Unique identifier for the filing.'),
        'sequence?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'filename?': type('string').describe('The name for the file.'),
        'sequence.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'filename.gte?': type('string').describe('The name for the file.'),
        'filename.gt?': type('string').describe('The name for the file.'),
        'filename.lte?': type('string').describe('The name for the file.'),
        'filename.lt?': type('string').describe('The name for the file.'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type("'sequence' | 'filename'"),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next_url?': 'string',
        request_id: 'string',
        results: type(
          type({
            description: type('string').describe('A description for the contents of the file.'),
            'filename?': type('string').describe('The name for the file.'),
            id: type('string').describe('An identifier unique to the filing for this data entry.'),
            sequence: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('File Sequence Number'),
            size_bytes: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The size of the file in bytes.'),
            source_url: type('string.url').describe(
              'The source URL is a link back to the upstream source for this file.',
            ),
            type: type('string').describe('The type of document contained in the file.'),
            file: 'unknown',
          }).describe(
            'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
          ),
        ).array(),
        status: 'string',
      }),
    ),
  getV1ReferenceSecFilingsFilingIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/v1/reference/sec/filings/{filing_id}/files/{file_id}',
      tags: ['reference:sec:filing:file'],
      summary: 'SEC Filing File',
      description: 'Get filing file',
      successDescription: 'The file data.',
    })
    .input(
      type({
        filing_id: type('string').describe('Unique identifier for the filing.'),
        file_id: type('string').describe('An identifier unique to the filing for this data entry.'),
      }),
    )
    .output(
      type({
        description: type('string').describe('A description for the contents of the file.'),
        'filename?': type('string').describe('The name for the file.'),
        id: type('string').describe('An identifier unique to the filing for this data entry.'),
        sequence: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        size_bytes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The size of the file in bytes.'),
        source_url: type('string.url').describe(
          'The source URL is a link back to the upstream source for this file.',
        ),
        type: type('string').describe('The type of document contained in the file.'),
        file: 'unknown',
      }).describe(
        'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
      ),
    ),
  getV1RelatedCompaniesTicker: oc
    .route({
      method: 'GET',
      path: '/v1/related-companies/{ticker}',
      tags: ['reference:related:companies'],
      summary: 'Related Companies',
      description:
        'Get a list of tickers related to the queried ticker based on News and Returns data.',
      successDescription: 'Related Companies.',
    })
    .input(type({ ticker: type('string') }))
    .output(
      type({
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            ticker: type('string').describe('A ticker related to the requested ticker.'),
          }).describe('The tickers related to the requested ticker.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
        'ticker?': type('string').describe('The ticker being queried.'),
      }),
    ),
  getV2AggsGroupedLocaleGlobalMarketCryptoDate: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/grouped/locale/global/market/crypto/{date}',
      tags: ['crypto:aggregates'],
      summary: 'Grouped Daily (Bars)',
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire cryptocurrency markets.\n',
      successDescription: 'The previous day OHLC for the ticker.',
    })
    .input(
      type({
        date: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsGroupedLocaleGlobalMarketFxDate: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/grouped/locale/global/market/fx/{date}',
      tags: ['fx:aggregates'],
      summary: 'Grouped Daily (Bars)',
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire forex markets.\n',
      successDescription: 'Previous day OHLC for ticker',
    })
    .input(
      type({
        date: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsGroupedLocaleUsMarketStocksDate: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/grouped/locale/us/market/stocks/{date}',
      tags: ['stocks:aggregates'],
      summary: 'Grouped Daily (Bars)',
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire stocks/equities markets.\n',
      successDescription: 'Previous day OHLC for ticker',
    })
    .input(
      type({
        date: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerCryptoTickerPrev: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{cryptoTicker}/prev',
      tags: ['crypto:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified cryptocurrency pair.\n",
      successDescription: 'The previous day OHLC for a ticker.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{cryptoTicker}/range/{multiplier}/{timespan}/{from}/{to}',
      tags: ['crypto:aggregates'],
      summary: 'Aggregates (Bars)',
      description:
        'Get aggregate bars for a cryptocurrency pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      successDescription: 'Cryptocurrency Aggregates.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        multiplier: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        timespan: type(
          "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        ),
        from: type('string'),
        to: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type("'asc' | 'desc'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerForexTickerPrev: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{forexTicker}/prev',
      tags: ['fx:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified forex pair.\n",
      successDescription: 'The previous day OHLC for the ticker.',
    })
    .input(
      type({
        forexTicker: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerForexTickerRangeMultiplierTimespanFromTo: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{forexTicker}/range/{multiplier}/{timespan}/{from}/{to}',
      tags: ['fx:aggregates'],
      summary: 'Aggregates (Bars)',
      description:
        'Get aggregate bars for a forex pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      successDescription: 'Forex Aggregates.',
    })
    .input(
      type({
        forexTicker: type('string'),
        multiplier: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        timespan: type(
          "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        ),
        from: type('string'),
        to: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type("'asc' | 'desc'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerIndicesTickerPrev: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{indicesTicker}/prev',
      tags: ['indices:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified index.\n",
      successDescription: 'The previous day OHLC for a index.',
    })
    .input(type({ indicesTicker: type('string') }))
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close value for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest value for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest value for the symbol in the given time period.',
              ),
              o: type('number').describe('The open value for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{indicesTicker}/range/{multiplier}/{timespan}/{from}/{to}',
      tags: ['indices:aggregates'],
      summary: 'Aggregates (Bars)',
      description:
        'Get aggregate bars for an index over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      successDescription: 'Index Aggregates.',
    })
    .input(
      type({
        indicesTicker: type('string'),
        multiplier: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        timespan: type(
          "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        ),
        from: type('string'),
        to: type('string'),
        'sort?': type("'asc' | 'desc'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close value for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest value for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest value for the symbol in the given time period.',
              ),
              o: type('number').describe('The open value for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerOptionsTickerPrev: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{optionsTicker}/prev',
      tags: ['options:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified option contract.\n",
      successDescription: 'The previous day OHLC for the options contract.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{optionsTicker}/range/{multiplier}/{timespan}/{from}/{to}',
      tags: ['options:aggregates'],
      summary: 'Aggregates (Bars)',
      description:
        'Get aggregate bars for an option contract over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      successDescription: 'Options Aggregates.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        multiplier: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        timespan: type(
          "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        ),
        from: type('string'),
        to: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type("'asc' | 'desc'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerStocksTickerPrev: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{stocksTicker}/prev',
      tags: ['stocks:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified stock ticker.\n",
      successDescription: 'The previous day OHLC for the ticker.',
    })
    .input(
      type({
        stocksTicker: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ),
  getV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo: oc
    .route({
      method: 'GET',
      path: '/v2/aggs/ticker/{stocksTicker}/range/{multiplier}/{timespan}/{from}/{to}',
      tags: ['stocks:aggregates'],
      summary: 'Aggregates (Bars)',
      description:
        'Get aggregate bars for a stock over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      successDescription: 'Stock Aggregates.',
    })
    .input(
      type({
        stocksTicker: type('string'),
        multiplier: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        timespan: type(
          "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        ),
        from: type('string'),
        to: type('string'),
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type("'asc' | 'desc'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type(
          type(
            type({
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
            }),
          ).and(
            type({
              adjusted: type('boolean').describe(
                'Whether or not this response was adjusted for splits.',
              ),
              queryCount: type('number.integer').describe(
                'The number of aggregates (minute or day) used to generate the response.',
              ),
              request_id: type('string').describe('A request id assigned by the server.'),
              resultsCount: type('number.integer').describe(
                'The total number of results for this request.',
              ),
              status: type('string').describe("The status of this request's response."),
            }),
          ),
        ).and(
          type({
            'results?': type(
              type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                'n?': type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                'vw?': type('number').describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('An array of results containing the requested data.'),
          }),
        ),
      ).and(
        type({
          'next_url?': type('string').describe(
            'If present, this value can be used to fetch the next page of data.',
          ),
        }),
      ),
    ),
  getV2LastNbboStocksTicker: oc
    .route({
      method: 'GET',
      path: '/v2/last/nbbo/{stocksTicker}',
      tags: ['stocks:last:quote'],
      summary: 'Last Quote',
      description: 'Get the most recent NBBO (Quote) tick for a given stock.',
      successDescription: 'The last NBBO tick for this stock.',
    })
    .input(type({ stocksTicker: type('string') }))
    .output(
      type({
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          'P?': type('number').describe('The ask price.'),
          'S?': type('number.integer').describe(
            'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          ),
          T: type('string').describe('The exchange symbol that this item is traded under.'),
          'X?': type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          'c?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          'f?': type('number.integer').describe(
            'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          ),
          'i?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The indicator code.',
            ),
          )
            .array()
            .describe(
              'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
            ),
          'p?': type('number').describe('The bid price.'),
          q: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          's?': type('number.integer').describe(
            'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          ),
          t: type('number.integer').describe(
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          ),
          'x?': type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          y: type('number.integer').describe(
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          ),
          'z?': type('number.integer').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
        }),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV2LastTradeOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v2/last/trade/{optionsTicker}',
      tags: ['options:last:trade'],
      summary: 'Last Trade',
      description: 'Get the most recent trade for a given options contract.',
      successDescription: 'The last trade for this options contract.',
    })
    .input(type({ optionsTicker: type('string') }))
    .output(
      type({
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          T: type('string').describe('The exchange symbol that this item is traded under.'),
          'c?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            ),
          'e?': type('number.integer').describe('The trade correction indicator.'),
          'f?': type('number.integer').describe(
            'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          ),
          i: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          ),
          p: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          q: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          'r?': type('number.integer').describe(
            'The ID for the Trade Reporting Facility where the trade took place.',
          ),
          's?': type('number').describe('The size of a trade (also known as volume).'),
          t: type('number.integer').describe(
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          ),
          x: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          y: type('number.integer').describe(
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          ),
          'z?': type('number.integer').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
        }),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV2LastTradeStocksTicker: oc
    .route({
      method: 'GET',
      path: '/v2/last/trade/{stocksTicker}',
      tags: ['stocks:last:trade'],
      summary: 'Last Trade',
      description: 'Get the most recent trade for a given stock.',
      successDescription: 'The last trade for this stock.',
    })
    .input(type({ stocksTicker: type('string') }))
    .output(
      type({
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          T: type('string').describe('The exchange symbol that this item is traded under.'),
          'c?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          ds: type('string').describe(
            'The size of the trade including the fractional component. This is represented as a decimal string.',
          ),
          'e?': type('number.integer').describe('The trade correction indicator.'),
          'f?': type('number.integer').describe(
            'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          ),
          i: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          ),
          p: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          q: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          'r?': type('number.integer').describe(
            'The ID for the Trade Reporting Facility where the trade took place.',
          ),
          's?': type('number').describe('The size of a trade (also known as volume).'),
          t: type('number.integer').describe(
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          ),
          x: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          y: type('number.integer').describe(
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          ),
          'z?': type('number.integer').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
        }),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV2ReferenceNews: oc
    .route({
      method: 'GET',
      path: '/v2/reference/news',
      tags: ['reference:news'],
      summary: 'Ticker News',
      description:
        'Get the most recent news articles relating to a stock ticker symbol, including a summary of the article and a link to the original source.',
      successDescription: 'An array of news articles.',
    })
    .input(
      type({
        'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
        'published_utc?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'ticker.gte?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'ticker.gt?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'ticker.lte?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'ticker.lt?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'published_utc.gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'published_utc.gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'published_utc.lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'published_utc.lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type("'published_utc'"),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'amp_url?': type('string').describe(
              'The mobile friendly Accelerated Mobile Page (AMP) URL.',
            ),
            article_url: type('string').describe('A link to the news article.'),
            author: type('string').describe("The article's author."),
            'description?': type('string').describe('A description of the article.'),
            id: type('string').describe('Unique identifier for the article.'),
            'image_url?': type('string').describe("The article's image URL."),
            'insights?': type(
              type({
                sentiment: type("'positive' | 'neutral' | 'negative'").describe(
                  'The sentiment of the insight.',
                ),
                sentiment_reasoning: type('string').describe('The reasoning behind the sentiment.'),
                ticker: type('string').describe('The ticker symbol associated with the insight.'),
              }),
            )
              .array()
              .describe('The insights related to the article.'),
            'keywords?': type('string[]').describe(
              'The keywords associated with the article (which will vary depending on\nthe publishing source).',
            ),
            published_utc: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
            ),
            publisher: type({
              'favicon_url?': type('string').describe("The publisher's homepage favicon URL."),
              homepage_url: type('string').describe("The publisher's homepage URL."),
              logo_url: type('string').describe("The publisher's logo URL."),
              name: type('string').describe("The publisher's name."),
            }).describe(
              "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
            ),
            tickers: type(
              type('string').describe('The exchange symbol that this item is traded under.'),
            )
              .array()
              .describe('The ticker symbols associated with the article.'),
            title: type('string').describe('The title of the news article.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getV2SnapshotLocaleGlobalMarketsCryptoTickers: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/crypto/tickers',
      tags: ['crypto:snapshot'],
      summary: 'All Tickers',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded cryptocurrency symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      successDescription: 'Get current state for all tickers',
    })
    .input(
      type({
        'tickers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastTrade: type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                  ),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                s: type('number').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
                x: type('number.integer').describe(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              }).describe('The most recent trade for this ticker.'),
              min: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    ),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTicker: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}',
      tags: ['crypto:snapshot'],
      summary: 'Ticker',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded cryptocurrency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      successDescription: 'Get current state for a ticker',
    })
    .input(type({ ticker: type('string') }))
    .output(
      type(
        type(
          type({ status: type('string').describe("The status of this request's response.") }),
        ).and(
          type({ request_id: type('string').describe('A request id assigned by the server.') }),
        ),
      ).and(
        type({
          'ticker?': type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastTrade: type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
              x: type('number.integer').describe(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            }).describe('The most recent trade for this ticker.'),
            min: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }).describe('Contains the requested snapshot data for the specified ticker.'),
        }),
      ),
    ),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}/book',
      tags: ['crypto:snapshot'],
      summary: 'Ticker Full Book (L2)',
      description:
        'Get the current level 2 book of a single ticker. This is the combined book from all of the exchanges.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      successDescription: 'Get current level 2 book for a ticker',
    })
    .input(type({ ticker: type('string') }))
    .output(
      type(type('string').describe("The status of this request's response.")).and(
        type({
          'data?': type({
            askCount: type('number').describe('The combined total number of asks in the book.'),
            asks: type(
              type({
                p: type('number').describe('The price of this book level.'),
                x: type({}).describe(
                  'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                ),
              }),
            ).array(),
            bidCount: type('number').describe('The combined total number of bids in the book.'),
            bids: type(
              type({
                p: type('number').describe('The price of this book level.'),
                x: type({}).describe(
                  'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                ),
              }),
            ).array(),
            spread: type('number').describe(
              'The difference between the best bid and the best ask price across exchanges.',
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        }),
      ),
    ),
  getV2SnapshotLocaleGlobalMarketsCryptoDirection: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/crypto/{direction}',
      tags: ['crypto:snapshot'],
      summary: 'Gainers/Losers',
      description:
        "Get the current top 20 gainers or losers of the day in cryptocurrency markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
      successDescription: 'Get the current gainers / losers of the day',
    })
    .input(type({ direction: type("'gainers' | 'losers'") }))
    .output(
      type(type('string').describe("The status of this request's response.")).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastTrade: type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                  ),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                s: type('number').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
                x: type('number.integer').describe(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              }).describe('The most recent trade for this ticker.'),
              min: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    ),
  getV2SnapshotLocaleGlobalMarketsForexTickers: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/forex/tickers',
      tags: ['fx:snapshot'],
      summary: 'All Tickers',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded forex symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      successDescription: 'Get current state for all tickers',
    })
    .input(
      type({
        'tickers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe(
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              ),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastQuote: type({
                a: type('number').describe('The ask price.'),
                b: type('number').describe('The bid price.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp of the quote.',
                ),
                x: type('number.integer').describe('The exchange ID on which this quote happened.'),
              }).describe('The most recent quote for this ticker.'),
              min: type({
                'c?': type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'h?': type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                'l?': type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                'n?': type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                'o?': type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                't?': type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                'v?': type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe(
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              ),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    ),
  getV2SnapshotLocaleGlobalMarketsForexTickersTicker: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/forex/tickers/{ticker}',
      tags: ['fx:snapshot'],
      summary: 'Ticker',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded currency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      successDescription: 'Get current state for a ticker',
    })
    .input(type({ ticker: type('string') }))
    .output(
      type(
        type(
          type({ status: type('string').describe("The status of this request's response.") }),
        ).and(
          type({ request_id: type('string').describe('A request id assigned by the server.') }),
        ),
      ).and(
        type({
          'ticker?': type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastQuote: type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp of the quote.',
              ),
              x: type('number.integer').describe('The exchange ID on which this quote happened.'),
            }).describe('The most recent quote for this ticker.'),
            min: type({
              'c?': type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'h?': type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              'l?': type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              'o?': type('number').describe(
                'The open price for the symbol in the given time period.',
              ),
              't?': type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              'v?': type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }).describe('Contains the requested snapshot data for the specified ticker.'),
        }),
      ),
    ),
  getV2SnapshotLocaleGlobalMarketsForexDirection: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/global/markets/forex/{direction}',
      tags: ['fx:snapshot'],
      summary: 'Gainers/Losers',
      description:
        "Get the current top 20 gainers or losers of the day in forex markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
      successDescription: 'Get the current gainers / losers of the day',
    })
    .input(type({ direction: type("'gainers' | 'losers'") }))
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe(
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              ),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastQuote: type({
                a: type('number').describe('The ask price.'),
                b: type('number').describe('The bid price.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp of the quote.',
                ),
                x: type('number.integer').describe('The exchange ID on which this quote happened.'),
              }).describe('The most recent quote for this ticker.'),
              min: type({
                'c?': type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'h?': type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                'l?': type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                'n?': type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                'o?': type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                't?': type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                'v?': type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe(
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              ),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    ),
  getV2SnapshotLocaleUsMarketsStocksTickers: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/us/markets/stocks/tickers',
      tags: ['stocks:snapshot'],
      summary: 'All Tickers',
      description:
        'Get the most up-to-date market data for all traded stock symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      successDescription: 'Get current state for all tickers',
    })
    .input(
      type({
        'tickers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type({
          'count?': type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'tickers?': type(
            type({
              'day?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              'lastQuote?': type({
                P: type('number').describe('The ask price.'),
                S: type('number.integer').describe('The ask size in lots.'),
                p: type('number').describe('The bid price.'),
                s: type('number.integer').describe('The bid size in lots.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
              }).describe(
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              ),
              'lastTrade?': type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ds: type('string').describe(
                  'The size of the trade including fractional shares, respresented as a string.',
                ),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                s: type('number.integer').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                x: type('number.integer').describe(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              }).describe(
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              ),
              'min?': type({
                av: type('number.integer').describe('The accumulated volume.'),
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                dav: type('string').describe(
                  'The accumulated volume including fractional shares, respresented as a string.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              'prevDay?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              'ticker?': type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              'todaysChange?': type('number').describe(
                'The value of the change from the previous day.',
              ),
              'todaysChangePerc?': type('number').describe(
                'The percentage change since the previous day.',
              ),
              'updated?': type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    ),
  getV2SnapshotLocaleUsMarketsStocksTickersStocksTicker: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/us/markets/stocks/tickers/{stocksTicker}',
      tags: ['stocks:snapshot'],
      summary: 'Ticker',
      description:
        'Get the most up-to-date market data for a single traded stock ticker.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      successDescription: 'Get current state for a ticker',
    })
    .input(type({ stocksTicker: type('string') }))
    .output(
      type(
        type(
          type({ status: type('string').describe("The status of this request's response.") }),
        ).and(
          type({ request_id: type('string').describe('A request id assigned by the server.') }),
        ),
      ).and(
        type({
          'ticker?': type({
            'day?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'lastQuote?': type({
              P: type('number').describe('The ask price.'),
              S: type('number.integer').describe('The ask size in lots.'),
              p: type('number').describe('The bid price.'),
              s: type('number.integer').describe('The bid size in lots.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
            }).describe(
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            ),
            'lastTrade?': type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              ds: type('string').describe(
                'The size of the trade including fractional shares, respresented as a string.',
              ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number.integer').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            }).describe(
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            ),
            'min?': type({
              av: type('number.integer').describe('The accumulated volume.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              dav: type('string').describe(
                'The accumulated volume including fractional shares, respresented as a string.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            'prevDay?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            'ticker?': type('string').describe(
              'The exchange symbol that this item is traded under.',
            ),
            'todaysChange?': type('number').describe(
              'The value of the change from the previous day.',
            ),
            'todaysChangePerc?': type('number').describe(
              'The percentage change since the previous day.',
            ),
            'updated?': type('number.integer').describe('The last updated timestamp.'),
          }).describe('Contains the requested snapshot data for the specified ticker.'),
        }),
      ),
    ),
  getV2SnapshotLocaleUsMarketsStocksDirection: oc
    .route({
      method: 'GET',
      path: '/v2/snapshot/locale/us/markets/stocks/{direction}',
      tags: ['stocks:snapshot'],
      summary: 'Gainers/Losers',
      description:
        "Get the most up-to-date market data for the current top 20 gainers or losers of the day in the stocks/equities markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\nThis output will only include tickers with a trading volume of 10,000 or more.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges.\n",
      successDescription: 'Get the current tickers of the day',
    })
    .input(
      type({
        direction: type("'gainers' | 'losers'"),
        'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              'day?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              'lastQuote?': type({
                P: type('number').describe('The ask price.'),
                S: type('number.integer').describe('The ask size in lots.'),
                p: type('number').describe('The bid price.'),
                s: type('number.integer').describe('The bid size in lots.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
              }).describe(
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              ),
              'lastTrade?': type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ds: type('string').describe(
                  'The size of the trade including fractional shares, respresented as a string.',
                ),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                s: type('number.integer').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                x: type('number.integer').describe(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              }).describe(
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              ),
              'min?': type({
                av: type('number.integer').describe('The accumulated volume.'),
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                dav: type('string').describe(
                  'The accumulated volume including fractional shares, respresented as a string.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              'prevDay?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              'ticker?': type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              'todaysChange?': type('number').describe(
                'The value of the change from the previous day.',
              ),
              'todaysChangePerc?': type('number').describe(
                'The percentage change since the previous day.',
              ),
              'updated?': type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    ),
  getV2TicksStocksNbboTickerDate: oc
    .route({
      method: 'GET',
      path: '/v2/ticks/stocks/nbbo/{ticker}/{date}',
      tags: ['stocks:quotes'],
      summary: 'Quotes (NBBO)',
      description: 'Get NBBO quotes for a given ticker symbol on a specified date.\n',
      successDescription: 'A list of quotes.',
    })
    .input(
      type({
        ticker: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timestampLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type({
          'db_latency?': type('number.integer').describe(
            'Latency in milliseconds for the query results from the database.',
          ),
          'results_count?': type('number.integer').describe(
            'The total number of results for this request.',
          ),
          'success?': type('boolean').describe(
            'Whether or not this query was executed successfully.',
          ),
          'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          'results?': type(
            type(
              type({
                T: type('string').describe('The exchange symbol that this item is traded under.'),
                f: type('number.integer').describe(
                  'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                ),
                q: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  ),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                y: type('number.integer').describe(
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                ),
              }),
            ).and(
              type({
                P: type('number').describe('The ask price.'),
                S: type('number.integer').describe(
                  'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                ),
                X: type('number.integer').describe(
                  'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                i: type(type('number.integer').describe('The indicator code.\n'))
                  .array()
                  .describe(
                    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                  ),
                p: type('number').describe('The bid price.'),
                s: type('number.integer').describe(
                  'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                ),
                x: type('number.integer').describe(
                  'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
                z: type('number.integer').describe(
                  'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                ),
              }),
            ),
          ).array(),
        }),
      ),
    ),
  getV2TicksStocksTradesTickerDate: oc
    .route({
      method: 'GET',
      path: '/v2/ticks/stocks/trades/{ticker}/{date}',
      tags: ['stocks:trades'],
      summary: 'Trades',
      description: 'Get trades for a given ticker symbol on a specified date.\n',
      successDescription: 'A list of trades.',
    })
    .input(
      type({
        ticker: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timestampLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type({
          'db_latency?': type('number.integer').describe(
            'Latency in milliseconds for the query results from the database.',
          ),
          'results_count?': type('number.integer').describe(
            'The total number of results for this request.',
          ),
          'success?': type('boolean').describe(
            'Whether or not this query was executed successfully.',
          ),
          'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          'results?': type(
            type(
              type({
                T: type('string').describe('The exchange symbol that this item is traded under.'),
                f: type('number.integer').describe(
                  'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                ),
                q: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  ),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                y: type('number.integer').describe(
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                ),
              }),
            ).and(
              type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                e: type('number.integer').describe('The trade correction indicator.\n'),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                r: type('number.integer').describe(
                  'The ID for the Trade Reporting Facility where the trade took place.\n',
                ),
                s: type('number').describe('The size of a trade (also known as volume).\n'),
                x: type('number.integer').describe(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
                z: type('number.integer').describe(
                  'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                ),
              }),
            ),
          ).array(),
        }),
      ),
    ),
  getV3QuotesFxTicker: oc
    .route({
      method: 'GET',
      path: '/v3/quotes/{fxTicker}',
      tags: ['fx:quotes'],
      summary: 'Quotes (BBO)',
      description: 'Get BBO quotes for a ticker symbol in a given time range.',
      successDescription: 'A list of quotes.',
    })
    .input(
      type({
        fxTicker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': type("'timestamp'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
            'ask_price?': type('number').describe('The ask price.'),
            'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
            'bid_price?': type('number').describe('The bid price.'),
            participant_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3QuotesOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v3/quotes/{optionsTicker}',
      tags: ['options:quotes'],
      summary: 'Quotes',
      description: 'Get quotes for an options ticker symbol in a given time range.',
      successDescription: 'A list of quotes.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': type("'timestamp'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
            'ask_price?': type('number').describe('The ask price.'),
            'ask_size?': type('number').describe(
              'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
            ),
            'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
            'bid_price?': type('number').describe('The bid price.'),
            'bid_size?': type('number').describe(
              'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3QuotesStockTicker: oc
    .route({
      method: 'GET',
      path: '/v3/quotes/{stockTicker}',
      tags: ['stocks:quotes'],
      summary: 'Quotes (NBBO)',
      description: 'Get NBBO quotes for a ticker symbol in a given time range.',
      successDescription: 'A list of quotes.',
    })
    .input(
      type({
        stockTicker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': type("'timestamp'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
            'ask_price?': type('number').describe('The ask price.'),
            'ask_size?': type('number').describe(
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            ),
            'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
            'bid_price?': type('number').describe('The bid price.'),
            'bid_size?': type('number').describe(
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            ),
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            'indicators?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The indicator code.',
              ),
            )
              .array()
              .describe(
                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
              ),
            participant_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
              ),
            'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            ),
            'trf_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceConditions: oc
    .route({
      method: 'GET',
      path: '/v3/reference/conditions',
      tags: ['reference:conditions'],
      summary: 'Conditions',
      description: 'List all conditions that Massive uses.',
    })
    .input(
      type({
        'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx'").describe(
          'An identifier for a group of similar financial instruments.',
        ),
        'data_type?': type("'trade' | 'bbo' | 'nbbo'").describe(
          'The type of financial data represented by a data model.',
        ),
        'id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('An identifier used by Massive for this condition. Unique per data type.'),
        'sip?': type("'CTA' | 'UTP' | 'OPRA'").describe('One of the SIPs.'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type("'asset_class' | 'id' | 'type' | 'name' | 'data_types' | 'legacy'"),
      }),
    )
    .output(
      type({
        count: type('number.integer').describe('The total number of results for this request.'),
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request ID assigned by the server.'),
        results: type(
          type({
            'abbreviation?': type('string').describe(
              'A commonly-used abbreviation for this condition.',
            ),
            asset_class: type("'stocks' | 'options' | 'crypto' | 'fx'").describe(
              'An identifier for a group of similar financial instruments.',
            ),
            data_types: type(
              type("'trade' | 'bbo' | 'nbbo'").describe(
                'The type of financial data represented by a data model.',
              ),
            )
              .array()
              .describe('Data types that this condition applies to.'),
            'description?': type('string').describe(
              'A short description of the semantics of this condition.',
            ),
            'exchange?': type('number.integer').describe(
              'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
            ),
            id: type('number.integer').describe(
              'An identifier used by Massive for this condition. Unique per data type.',
            ),
            'legacy?': type('boolean').describe(
              "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
            ),
            name: type('string').describe('The name of this condition.'),
            sip_mapping: type({
              'CTA?': type('string').describe(
                'Condition code from the Consolidated Tape Association (CTA).',
              ),
              'OPRA?': type('string').describe(
                'Condition code from the Options Price Reporting Authority (OPRA).',
              ),
              'UTP?': type('string').describe('Condition code from UTP Plan (UTP).'),
            }).describe(
              'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
            ),
            type: type(
              "'sale_condition' | 'quote_condition' | 'sip_generated_flag' | 'financial_status_indicator' | 'short_sale_restriction_indicator' | 'settlement_condition' | 'market_condition' | 'trade_thru_exempt'",
            ).describe('An identifier for a collection of related conditions.'),
            'update_rules?': type({
              consolidated: type({
                updates_high_low: type('boolean').describe(
                  'Whether or not trades with this condition update the high/low.',
                ),
                updates_open_close: type('boolean').describe(
                  'Whether or not trades with this condition update the open/close.',
                ),
                updates_volume: type('boolean').describe(
                  'Whether or not trades with this condition update the volume.',
                ),
              }).describe('Describes aggregation rules on a consolidated (all exchanges) basis.'),
              market_center: type({
                updates_high_low: type('boolean').describe(
                  'Whether or not trades with this condition update the high/low.',
                ),
                updates_open_close: type('boolean').describe(
                  'Whether or not trades with this condition update the open/close.',
                ),
                updates_volume: type('boolean').describe(
                  'Whether or not trades with this condition update the volume.',
                ),
              }).describe('Describes aggregation rules on a per-market-center basis.'),
            }).describe('A list of aggregation rules.'),
          }).describe(
            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
          ),
        )
          .array()
          .describe('An array of conditions that match your query.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceDividends: oc
    .route({
      method: 'GET',
      path: '/v3/reference/dividends',
      tags: ['reference:dividends'],
      summary: 'Dividends v3',
      description:
        'Get a list of historical cash dividends, including the ticker symbol,\ndeclaration date, ex-dividend date, record date, pay date, frequency,\nand amount.',
    })
    .input(
      type({
        'ticker?': type('string'),
        'ex_dividend_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'frequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 12 | 24 | 52'),
        'cash_amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dividend_type?': type("'CD' | 'SC' | 'LT' | 'ST'").describe(
          'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
        ),
        'ticker.gte?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.lte?': type('string'),
        'ticker.lt?': type('string'),
        'ex_dividend_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ex_dividend_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ex_dividend_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ex_dividend_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cash_amount.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash_amount.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash_amount.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cash_amount.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type(
          "'ex_dividend_date' | 'pay_date' | 'declaration_date' | 'record_date' | 'cash_amount' | 'ticker'",
        ),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            cash_amount: type('number').describe(
              'The cash amount of the dividend per share owned.',
            ),
            'currency?': type('string').describe('The currency in which the dividend is paid.'),
            'declaration_date?': type('string').describe(
              'The date that the dividend was announced.',
            ),
            dividend_type: type("'CD' | 'SC' | 'LT' | 'ST'").describe(
              'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
            ),
            ex_dividend_date: type('string').describe(
              'The date that the stock first trades without the dividend, determined by the exchange.',
            ),
            frequency: type('number.integer').describe(
              'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
            ),
            id: type('string').describe('The unique identifier of the dividend.'),
            'pay_date?': type('string').describe('The date that the dividend is paid out.'),
            'record_date?': type('string').describe(
              'The date that the stock must be held to receive the dividend, set by the company.',
            ),
            ticker: type('string').describe('The ticker symbol of the dividend.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }).describe('A list of dividends.'),
    ),
  getV3ReferenceExchanges: oc
    .route({
      method: 'GET',
      path: '/v3/reference/exchanges',
      tags: ['reference:exchanges'],
      summary: 'Exchanges',
      description: 'List all exchanges that Massive knows about.',
    })
    .input(
      type({
        'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'futures'").describe(
          'An identifier for a group of similar financial instruments.',
        ),
        'locale?': type("'us' | 'global'").describe('An identifier for a geographical location.'),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        request_id: type('string').describe('A request ID assigned by the server.'),
        'results?': type(
          type({
            'acronym?': type('string').describe('A commonly used abbreviation for this exchange.'),
            asset_class: type("'stocks' | 'options' | 'crypto' | 'fx' | 'futures'").describe(
              'An identifier for a group of similar financial instruments.',
            ),
            id: type('number.integer').describe(
              'A unique identifier used by Massive for this exchange.',
            ),
            locale: type("'us' | 'global'").describe('An identifier for a geographical location.'),
            'mic?': type('string').describe(
              'The Market Identifier Code of this exchange (see ISO 10383).',
            ),
            name: type('string').describe('Name of this exchange.'),
            'operating_mic?': type('string').describe(
              'The MIC of the entity that operates this exchange.',
            ),
            'participant_id?': type('string').describe(
              "The ID used by SIP's to represent this exchange.",
            ),
            type: type("'exchange' | 'TRF' | 'SIP'").describe('Represents the type of exchange.'),
            'url?': type('string').describe("A link to this exchange's website, if one exists."),
          }).describe('An entity that reports trades.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceOptionsContracts: oc
    .route({
      method: 'GET',
      path: '/v3/reference/options/contracts',
      tags: ['reference:options:contracts:list'],
      summary: 'Options Contracts',
      description:
        'Query for historical options contracts. This provides both active and expired options contracts.',
      successDescription: 'A list of options contracts',
    })
    .input(
      type({
        'underlying_ticker?': type('string'),
        'ticker?': type('string'),
        'contract_type?': type("'call' | 'put'"),
        'expiration_date?': type('string'),
        'as_of?': type('string'),
        'strike_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'underlying_ticker.gte?': type('string'),
        'underlying_ticker.gt?': type('string'),
        'underlying_ticker.lte?': type('string'),
        'underlying_ticker.lt?': type('string'),
        'expiration_date.gte?': type('string'),
        'expiration_date.gt?': type('string'),
        'expiration_date.lte?': type('string'),
        'expiration_date.lt?': type('string'),
        'strike_price.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type("'ticker' | 'underlying_ticker' | 'expiration_date' | 'strike_price'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'additional_underlyings?': type(
              type({
                'amount?': type('number').describe(
                  'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                ),
                'type?': type('string').describe(
                  'The type of the additional underlying asset, either equity or currency.',
                ),
                'underlying?': type('string').describe(
                  'The name of the additional underlying asset.',
                ),
              }),
            )
              .array()
              .describe(
                'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
              ),
            'cfi?': type('string').describe(
              'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
            ),
            'company_ticker?': type('string').describe(
              'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
            ),
            'contract_type?': type('string').describe(
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            ),
            'correction?': type('number.integer').describe(
              'The correction number for this option contract.',
            ),
            'exercise_style?': type("'american' | 'european' | 'bermudan'").describe(
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
            ),
            'expiration_date?': type('string').describe(
              "The contract's expiration date in YYYY-MM-DD format.",
            ),
            'metric?': type('string').describe(
              'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
            ),
            'primary_exchange?': type('string').describe(
              'The MIC code of the primary exchange that this contract is listed on.',
            ),
            'report_time?': type("'AM' | 'PM'").describe(
              'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
            ),
            'reporting_period?': type('string').describe(
              'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
            ),
            'scale?': type('number.integer').describe(
              'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
            ),
            'shares_per_contract?': type('number').describe(
              'The number of shares per contract for this contract.',
            ),
            'strike_price?': type('number').describe('The strike price of the option contract.'),
            'ticker?': type('string').describe('The ticker for the option contract.'),
            'type?': type("'standard' | 'binary'").describe(
              'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
            ),
            'underlying_ticker?': type('string').describe(
              'The underlying ticker that the option contract relates to.',
            ),
            'underlying_type?': type("'kpi' | 'equity'").describe(
              'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
            ),
          }).describe('Contains the requested data for the specified options contract.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceOptionsContractsOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v3/reference/options/contracts/{options_ticker}',
      tags: ['reference:options:contract'],
      summary: 'Options Contract',
      description: 'Get an options contract',
      successDescription: 'A specific options contract',
    })
    .input(type({ options_ticker: type('string'), 'as_of?': type('string') }))
    .output(
      type({
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type({
          'additional_underlyings?': type(
            type({
              'amount?': type('number').describe(
                'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
              ),
              'type?': type('string').describe(
                'The type of the additional underlying asset, either equity or currency.',
              ),
              'underlying?': type('string').describe(
                'The name of the additional underlying asset.',
              ),
            }),
          )
            .array()
            .describe(
              'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
            ),
          'cfi?': type('string').describe(
            'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
          ),
          'company_ticker?': type('string').describe(
            'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
          ),
          'contract_type?': type('string').describe(
            'The type of contract. Can be "put", "call", or in some rare cases, "other".',
          ),
          'correction?': type('number.integer').describe(
            'The correction number for this option contract.',
          ),
          'exercise_style?': type("'american' | 'european' | 'bermudan'").describe(
            'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
          ),
          'expiration_date?': type('string').describe(
            "The contract's expiration date in YYYY-MM-DD format.",
          ),
          'metric?': type('string').describe(
            'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
          ),
          'primary_exchange?': type('string').describe(
            'The MIC code of the primary exchange that this contract is listed on.',
          ),
          'report_time?': type("'AM' | 'PM'").describe(
            'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
          ),
          'reporting_period?': type('string').describe(
            'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
          ),
          'scale?': type('number.integer').describe(
            'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
          ),
          'shares_per_contract?': type('number').describe(
            'The number of shares per contract for this contract.',
          ),
          'strike_price?': type('number').describe('The strike price of the option contract.'),
          'ticker?': type('string').describe('The ticker for the option contract.'),
          'type?': type("'standard' | 'binary'").describe(
            'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
          ),
          'underlying_ticker?': type('string').describe(
            'The underlying ticker that the option contract relates to.',
          ),
          'underlying_type?': type("'kpi' | 'equity'").describe(
            'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
          ),
        }).describe('Contains the requested data for the specified options contract.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceSplits: oc
    .route({
      method: 'GET',
      path: '/v3/reference/splits',
      tags: ['reference:stocks'],
      summary: 'Stock Splits v3',
      description:
        'Get a list of historical stock splits, including the ticker symbol, the execution date, and the factors of the split ratio.',
      successDescription: 'A list of stock splits.',
    })
    .input(
      type({
        'ticker?': type('string'),
        'execution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'reverse_split?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'ticker.gte?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.lte?': type('string'),
        'ticker.lt?': type('string'),
        'execution_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'execution_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'execution_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'execution_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type("'execution_date' | 'ticker'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            execution_date: type('string').describe(
              'The execution date of the stock split. On this date the stock split was applied.',
            ),
            id: type('string').describe('The unique identifier for this stock split.'),
            split_from: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
              ),
            split_to: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
              ),
            ticker: type('string').describe('The ticker symbol of the stock split.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceTickers: oc
    .route({
      method: 'GET',
      path: '/v3/reference/tickers',
      tags: ['reference:tickers:list'],
      summary: 'Tickers',
      description:
        'Query all ticker symbols which are supported by Massive. This API currently includes Stocks/Equities, Indices, Forex, and Crypto.',
      successDescription: 'Reference Tickers.',
    })
    .input(
      type({
        'ticker?': type('string'),
        'type?': type.enumerated(
          'CS',
          'ADRC',
          'ADRP',
          'ADRR',
          'UNIT',
          'RIGHT',
          'PFD',
          'FUND',
          'SP',
          'WARRANT',
          'INDEX',
          'ETF',
          'ETN',
          'OS',
          'GDR',
          'OTHER',
          'NYRS',
          'AGEN',
          'EQLK',
          'BOND',
          'ADRW',
          'BASKET',
          'LT',
        ),
        'market?': type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'"),
        'exchange?': type('string'),
        'cusip?': type('string'),
        'cik?': type('string'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'search?': type('string'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ticker.gte?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.lte?': type('string'),
        'ticker.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type(
          "'ticker' | 'name' | 'market' | 'locale' | 'primary_exchange' | 'type' | 'currency_symbol' | 'currency_name' | 'base_currency_symbol' | 'base_currency_name' | 'cik' | 'composite_figi' | 'share_class_figi' | 'last_updated_utc' | 'delisted_utc'",
        ),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'active?': type('boolean').describe(
              'Whether or not the asset is actively traded. False means the asset has been delisted.',
            ),
            'base_currency_name?': type('string').describe(
              'The name of the currency that this asset is priced against.',
            ),
            'base_currency_symbol?': type('string').describe(
              'The ISO 4217 code of the currency that this asset is priced against.',
            ),
            'cik?': type('string').describe(
              'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
            ),
            'composite_figi?': type('string').describe(
              'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            ),
            'currency_name?': type('string').describe(
              'The name of the currency that this asset is traded with.',
            ),
            'currency_symbol?': type('string').describe(
              'The ISO 4217 code of the currency that this asset is traded with.',
            ),
            'delisted_utc?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The last date that the asset was traded.'),
            'last_updated_utc?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The information is accurate up to this time.'),
            locale: type("'us' | 'global'").describe('The locale of the asset.'),
            market: type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'").describe(
              'The market type of the asset.',
            ),
            name: type('string').describe(
              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
            ),
            'primary_exchange?': type('string').describe(
              'The ISO code of the primary listing exchange for this asset.',
            ),
            'share_class_figi?': type('string').describe(
              'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            'type?': type('string').describe(
              'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
            ),
          }),
        )
          .array()
          .describe(
            'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
          ),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceTickersTypes: oc
    .route({
      method: 'GET',
      path: '/v3/reference/tickers/types',
      tags: ['reference:tickers:types'],
      summary: 'Ticker Types',
      description: 'List all ticker types that Massive has.',
    })
    .input(
      type({
        'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'").describe(
          'An identifier for a group of similar financial instruments.',
        ),
        'locale?': type("'us' | 'global'").describe('An identifier for a geographical location.'),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        request_id: type('string').describe('A request ID assigned by the server.'),
        'results?': type(
          type({
            asset_class: type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'").describe(
              'An identifier for a group of similar financial instruments.',
            ),
            code: type('string').describe('A code used by Massive to refer to this ticker type.'),
            description: type('string').describe('A short description of this ticker type.'),
            locale: type("'us' | 'global'").describe('An identifier for a geographical location.'),
          }).describe('Describes the type of financial instrument represented by a ticker.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3ReferenceTickersTicker: oc
    .route({
      method: 'GET',
      path: '/v3/reference/tickers/{ticker}',
      tags: ['reference:tickers:get'],
      summary: 'Ticker Details v3',
      description:
        'Get a single ticker supported by Massive. This response will have detailed information about the ticker and the company behind it.',
      successDescription: 'Reference Tickers.',
    })
    .input(
      type({
        ticker: type('string'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type({
          active: type('boolean').describe(
            'Whether or not the asset is actively traded. False means the asset has been delisted.',
          ),
          'address?': type({
            'address1?': type('string').describe(
              "The first line of the company's headquarters address.",
            ),
            'address2?': type('string').describe(
              "The second line of the company's headquarters address, if applicable.",
            ),
            'city?': type('string').describe("The city of the company's headquarters address."),
            'postal_code?': type('string').describe(
              "The postal code of the company's headquarters address.",
            ),
            'state?': type('string').describe("The state of the company's headquarters address."),
          }).describe('Company headquarters address details.'),
          'branding?': type({
            'icon_url?': type('string').describe(
              "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
            ),
            'logo_url?': type('string').describe(
              'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
            ),
          }).describe('Provides URLs aiding in visual identification.'),
          'cik?': type('string').describe(
            'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
          ),
          'composite_figi?': type('string').describe(
            'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          ),
          currency_name: type('string').describe(
            'The name of the currency that this asset is traded with.',
          ),
          'delisted_utc?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The last date that the asset was traded.'),
          'description?': type('string').describe(
            'A description of the company and what they do/offer.',
          ),
          'homepage_url?': type('string').describe("The URL of the company's website homepage."),
          'list_date?': type('string').describe(
            "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
          ),
          locale: type("'us' | 'global'").describe('The locale of the asset.'),
          market: type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'").describe(
            'The market type of the asset.',
          ),
          'market_cap?': type('number').describe(
            'The most recent close price of the ticker multiplied by weighted outstanding shares.',
          ),
          name: type('string').describe(
            'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
          ),
          'phone_number?': type('string').describe(
            'The phone number for the company behind this ticker.',
          ),
          'primary_exchange?': type('string').describe(
            'The ISO code of the primary listing exchange for this asset.',
          ),
          'round_lot?': type('number').describe('Round lot size of this security.'),
          'share_class_figi?': type('string').describe(
            'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          ),
          'share_class_shares_outstanding?': type('number').describe(
            'The recorded number of outstanding shares for this particular share class.',
          ),
          'sic_code?': type('string').describe(
            'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
          ),
          'sic_description?': type('string').describe("A description of this ticker's SIC code."),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          'ticker_root?': type('string').describe(
            'The root of a specified ticker. For example, the root of BRK.A is BRK.',
          ),
          'ticker_suffix?': type('string').describe(
            'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
          ),
          'total_employees?': type('number').describe(
            'The approximate number of employees for the company.',
          ),
          'type?': type('string').describe(
            'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
          ),
          'weighted_shares_outstanding?': type('number').describe(
            'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
          ),
        }).describe('Ticker with details.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getV3Snapshot: oc
    .route({
      method: 'GET',
      path: '/v3/snapshot',
      summary: 'Universal Snapshot',
      description: 'Get snapshots for assets of all types',
      successDescription: 'Snapshots for the ticker list',
    })
    .input(
      type({
        'ticker?': type('string'),
        'type?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'"),
        'ticker.gte?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.lte?': type('string'),
        'ticker.lt?': type('string'),
        'ticker.any_of?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': type("'ticker'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'break_even_price?': type('number').describe(
              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            ),
            'details?': type({
              contract_type: type("'put' | 'call' | 'other'").describe(
                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              ),
              exercise_style: type("'american' | 'european' | 'bermudan'").describe(
                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              ),
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The contract's expiration date in YYYY-MM-DD format."),
              shares_per_contract: type('number').describe(
                'The number of shares per contract for this contract.',
              ),
              strike_price: type('number').describe('The strike price of the option contract.'),
            }).describe('The details for this contract.'),
            'error?': type('string').describe('The error while looking for this ticker.'),
            'fmv?': type('number').describe(
              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'fmv_last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
              ),
            'greeks?': type({
              delta: type('number').describe(
                "The change in the option's price per $0.01 increment in the price of the underlying asset.",
              ),
              gamma: type('number').describe(
                'The change in delta per $0.01 change in the price of the underlying asset.',
              ),
              theta: type('number').describe("The change in the option's price per day."),
              vega: type('number').describe(
                "The change in the option's price per 1% increment in volatility.",
              ),
            }).describe(
              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
            ),
            'implied_volatility?': type('number').describe(
              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            ),
            'last_minute?': type({
              close: type('number').describe('The closing value for the minute aggreate.'),
              'decimal_volume?': type('string').describe(
                'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
              ),
              high: type('number').describe('The highest value for the minute aggregate.'),
              low: type('number').describe('The lowest value for the minute aggregate.'),
              open: type('number').describe('The open value for the minute aggregate.'),
              transactions: type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The number of transactions that took place within the minute aggregate.'),
              volume: type('number').describe('The trading volume for the minute aggregate.'),
              vwap: type('number').describe(
                'The trading volume weighted average price for the minute aggregate.',
              ),
            }).describe('The most recent minute aggregate for this stock.'),
            'last_quote?': type({
              ask: type('number').describe('The ask price.'),
              'ask_exchange?': type('number.integer').describe(
                'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              'ask_size?': type('number').describe(
                'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
              ),
              bid: type('number').describe('The bid price.'),
              'bid_exchange?': type('number.integer').describe(
                'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              'bid_size?': type('number').describe(
                'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
              ),
              last_updated: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'midpoint?': type('number').describe('The average of the bid and ask price.'),
              timeframe: type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
            ),
            'last_trade?': type({
              'conditions?': type(
                type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                  'The condition code.',
                ),
              )
                .array()
                .describe(
                  'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                ),
              'decimal_size?': type('string').describe(
                'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
              ),
              'exchange?': type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              'id?': type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
              ),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'participant_timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
              price: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              ),
              'sip_timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                ),
              size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The size of a trade (also known as volume).',
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent quote for this contract. This is only returned if your current plan includes trades.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'market_status?': type('string').describe(
              'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
            ),
            'message?': type('string').describe('The error message while looking for this ticker.'),
            'name?': type('string').describe('The name of this contract.'),
            'open_interest?': type('number').describe(
              'The quantity of this contract held at the end of the last trading day.',
            ),
            'session?': type({
              'change?': type('number').describe(
                'The value of the price change for the asset from the previous trading day.',
              ),
              'change_percent?': type('number').describe(
                'The percent of the price change for the asset from the previous trading day.',
              ),
              'close?': type('number').describe('The closing price of the asset for the day.'),
              'decimal_volume?': type('string').describe(
                'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
              ),
              'early_trading_change?': type('number').describe(
                "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
              ),
              'early_trading_change_percent?': type('number').describe(
                "Today's early trading change as a percentage of `previous_close`.",
              ),
              'high?': type('number').describe('The highest price of the asset for the day.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                ),
              'late_trading_change?': type('number').describe(
                "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
              ),
              'late_trading_change_percent?': type('number').describe(
                "Today's late trading change as a percentage of today's `close`.",
              ),
              'low?': type('number').describe('The lowest price of the asset for the day.'),
              'open?': type('number').describe('The open price of the asset for the day.'),
              'overnight_trading_change?': type('number').describe(
                "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
              ),
              'overnight_trading_change_percent?': type('number').describe(
                "Today's overnight trading change as a percentage of `previous_close`.",
              ),
              'previous_close?': type('number').describe(
                "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
              ),
              'price?': type('number').describe(
                'The price of the most recent trade or bid price for this asset.',
              ),
              'regular_trading_change?': type('number').describe(
                "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
              ),
              'regular_trading_change_percent?': type('number').describe(
                "Today's regular trading change as a percentage of `previous_close`.",
              ),
              'volume?': type('number').describe(
                'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
              ),
              'vwap?': type('number').describe(
                "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
              ),
            }).describe(
              "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
            ),
            ticker: type('string').describe('The ticker symbol for the asset.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'type?': type("'stocks' | 'options' | 'fx' | 'crypto' | 'indices'").describe(
              'The asset class for this ticker.',
            ),
            'underlying_asset?': type({
              change_to_break_even: type('number').describe(
                'The change in price for the contract to break even.',
              ),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'price?': type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
              ),
              ticker: type('string').describe(
                "The ticker symbol for the contract's underlying asset.",
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
              'value?': type('number').describe('The value of the underlying index.'),
            }).describe(
              'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
            ),
            'value?': type('number').describe('Value of Index.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3SnapshotIndices: oc
    .route({
      method: 'GET',
      path: '/v3/snapshot/indices',
      tags: ['indices:snapshot'],
      summary: 'Indices Snapshot',
      description: 'Get a Snapshot of indices data for said tickers',
      successDescription: 'Snapshots for indices data of the underlying ticker',
    })
    .input(
      type({
        'ticker.any_of?': type('string'),
        'ticker?': type('string'),
        'ticker.gte?': type('string'),
        'ticker.gt?': type('string'),
        'ticker.lte?': type('string'),
        'ticker.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': type("'ticker'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'error?': type('string').describe('The error while looking for this ticker.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'market_status?': type('string').describe(
              'The market status for the market that trades this ticker.',
            ),
            'message?': type('string').describe('The error message while looking for this ticker.'),
            'name?': type('string').describe('Name of Index.'),
            'session?': type({
              'change?': type('number').describe(
                'The value of the change for the index from the previous trading day.',
              ),
              'change_percent?': type('number').describe(
                'The percent of the change for the index from the previous trading day.',
              ),
              'close?': type('number').describe('The closing value for the index of the day.'),
              'high?': type('number').describe('The highest value for the index of the day.'),
              'low?': type('number').describe('The lowest value for the index of the day.'),
              'open?': type('number').describe('The open value for the index of the day.'),
              'previous_close?': type('number').describe(
                'The closing value for the index of previous trading day.',
              ),
            }).describe(
              'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
            ),
            ticker: type('string').describe('Ticker of asset queried.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'type?': type("'indices'").describe('The indices market.'),
            'value?': type('number').describe('Value of Index.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3SnapshotOptionsUnderlyingAsset: oc
    .route({
      method: 'GET',
      path: '/v3/snapshot/options/{underlyingAsset}',
      tags: ['options:snapshot'],
      summary: 'Options Chain',
      description: 'Get the snapshot of all options contracts for an underlying ticker.',
      successDescription: 'Snapshots for options contracts of the underlying ticker',
    })
    .input(
      type({
        underlyingAsset: type('string'),
        'strike_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'expiration_date?': type('string'),
        'contract_type?': type("'call' | 'put'"),
        'strike_price.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'expiration_date.gte?': type('string'),
        'expiration_date.gt?': type('string'),
        'expiration_date.lte?': type('string'),
        'expiration_date.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': type("'ticker' | 'expiration_date' | 'strike_price'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            break_even_price: type('number').describe(
              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            ),
            day: type({
              change: type('number').describe(
                'The value of the price change for the contract from the previous trading day.',
              ),
              change_percent: type('number').describe(
                'The percent of the price change for the contract from the previous trading day.',
              ),
              close: type('number').describe('The closing price for the contract of the day.'),
              high: type('number').describe('The highest price for the contract of the day.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              low: type('number').describe('The lowest price for the contract of the day.'),
              open: type('number').describe('The open price for the contract of the day.'),
              previous_close: type('number').describe(
                'The closing price for the contract of previous trading day.',
              ),
              volume: type('number').describe('The trading volume for the contract of the day.'),
              vwap: type('number').describe(
                'The trading volume weighted average price for the contract of the day.',
              ),
            }).describe('The most recent daily bar for this contract.'),
            details: type({
              contract_type: type("'put' | 'call' | 'other'").describe(
                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              ),
              exercise_style: type("'american' | 'european' | 'bermudan'").describe(
                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              ),
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The contract's expiration date in YYYY-MM-DD format."),
              shares_per_contract: type('number').describe(
                'The number of shares per contract for this contract.',
              ),
              strike_price: type('number').describe('The strike price of the option contract.'),
              ticker: type('string').describe('The ticker symbol for the asset.'),
            }).describe('The details for this contract.'),
            'fmv?': type('number').describe(
              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'fmv_last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
              ),
            'greeks?': type({
              delta: type('number').describe(
                "The change in the option's price per $0.01 increment in the price of the underlying asset.",
              ),
              gamma: type('number').describe(
                'The change in delta per $0.01 change in the price of the underlying asset.',
              ),
              theta: type('number').describe("The change in the option's price per day."),
              vega: type('number').describe(
                "The change in the option's price per 1% increment in volatility.",
              ),
            }).describe(
              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
            ),
            'implied_volatility?': type('number').describe(
              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            ),
            last_quote: type({
              ask: type('number').describe('The ask price.'),
              'ask_exchange?': type('number').describe(
                'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              ask_size: type('number').describe('The ask size.'),
              bid: type('number').describe('The bid price.'),
              'bid_exchange?': type('number').describe(
                'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              bid_size: type('number').describe('The bid size.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              midpoint: type('number').describe('The average of the bid and ask price.'),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
            ),
            'last_trade?': type({
              'conditions?': type(
                type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                  'The condition code.',
                ),
              )
                .array()
                .describe(
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                ),
              exchange: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              price: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              ),
              sip_timestamp: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                ),
              size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The size of a trade (also known as volume).',
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent trade for this contract. This is only returned if your current plan includes trades.',
            ),
            open_interest: type('number').describe(
              'The quantity of this contract held at the end of the last trading day.',
            ),
            underlying_asset: type({
              change_to_break_even: type('number').describe(
                'The change in price for the contract to break even.',
              ),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'price?': type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
              ),
              ticker: type('string').describe(
                "The ticker symbol for the contract's underlying asset.",
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
              'value?': type('number').describe('The value of the underlying index.'),
            }).describe(
              'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
            ),
          }).describe('Contains the requested snapshot data for the specified contract.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3SnapshotOptionsUnderlyingAssetOptionContract: oc
    .route({
      method: 'GET',
      path: '/v3/snapshot/options/{underlyingAsset}/{optionContract}',
      tags: ['options:snapshot'],
      summary: 'Option Contract',
      description: 'Get the snapshot of an option contract for a stock equity.',
      successDescription: 'Snapshot of the option contract.',
    })
    .input(type({ underlyingAsset: type('string'), optionContract: type('string') }))
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          break_even_price: type('number').describe(
            'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
          ),
          day: type({
            change: type('number').describe(
              'The value of the price change for the contract from the previous trading day.',
            ),
            change_percent: type('number').describe(
              'The percent of the price change for the contract from the previous trading day.',
            ),
            close: type('number').describe('The closing price for the contract of the day.'),
            high: type('number').describe('The highest price for the contract of the day.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            low: type('number').describe('The lowest price for the contract of the day.'),
            open: type('number').describe('The open price for the contract of the day.'),
            previous_close: type('number').describe(
              'The closing price for the contract of previous trading day.',
            ),
            volume: type('number').describe('The trading volume for the contract of the day.'),
            vwap: type('number').describe(
              'The trading volume weighted average price for the contract of the day.',
            ),
          }).describe('The most recent daily bar for this contract.'),
          details: type({
            contract_type: type("'put' | 'call' | 'other'").describe(
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            ),
            exercise_style: type("'american' | 'european' | 'bermudan'").describe(
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
            ),
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The contract's expiration date in YYYY-MM-DD format."),
            shares_per_contract: type('number').describe(
              'The number of shares per contract for this contract.',
            ),
            strike_price: type('number').describe('The strike price of the option contract.'),
            ticker: type('string').describe('The ticker symbol for the asset.'),
          }).describe('The details for this contract.'),
          'fmv?': type('number').describe(
            'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          'fmv_last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            ),
          'greeks?': type({
            delta: type('number').describe(
              "The change in the option's price per $0.01 increment in the price of the underlying asset.",
            ),
            gamma: type('number').describe(
              'The change in delta per $0.01 change in the price of the underlying asset.',
            ),
            theta: type('number').describe("The change in the option's price per day."),
            vega: type('number').describe(
              "The change in the option's price per 1% increment in volatility.",
            ),
          }).describe(
            'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
          ),
          'implied_volatility?': type('number').describe(
            "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
          ),
          last_quote: type({
            ask: type('number').describe('The ask price.'),
            'ask_exchange?': type('number').describe(
              'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            ask_size: type('number').describe('The ask size.'),
            bid: type('number').describe('The bid price.'),
            'bid_exchange?': type('number').describe(
              'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            bid_size: type('number').describe('The bid size.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            midpoint: type('number').describe('The average of the bid and ask price.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
          ),
          'last_trade?': type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The size of a trade (also known as volume).',
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent trade for this contract. This is only returned if your current plan includes trades.',
          ),
          open_interest: type('number').describe(
            'The quantity of this contract held at the end of the last trading day.',
          ),
          underlying_asset: type({
            change_to_break_even: type('number').describe(
              'The change in price for the contract to break even.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
            ),
            ticker: type('string').describe(
              "The ticker symbol for the contract's underlying asset.",
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'value?': type('number').describe('The value of the underlying index.'),
          }).describe(
            'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
          ),
        }).describe('Contains the requested snapshot data for the specified contract.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3TradesCryptoTicker: oc
    .route({
      method: 'GET',
      path: '/v3/trades/{cryptoTicker}',
      tags: ['crypto:trades'],
      summary: 'Trades',
      description: 'Get trades for a crypto ticker symbol in a given time range.',
      successDescription: 'A list of trades.',
    })
    .input(
      type({
        cryptoTicker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': type("'timestamp'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
              'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade in the base currency of the crypto pair.',
            ),
            'received_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy timestamp of when the tick was received by Massive.',
              ),
            size: type('number').describe('The size of a trade (also known as volume).'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3TradesOptionsTicker: oc
    .route({
      method: 'GET',
      path: '/v3/trades/{optionsTicker}',
      tags: ['options:trades'],
      summary: 'Trades',
      description: 'Get trades for an options ticker symbol in a given time range.',
      successDescription: 'A list of trades.',
    })
    .input(
      type({
        optionsTicker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': type("'timestamp'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            'correction?': type('number.integer').describe('The trade correction indicator.'),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
              'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
            ),
            'sequence_number?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number').describe('The size of a trade (also known as volume).'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getV3TradesStockTicker: oc
    .route({
      method: 'GET',
      path: '/v3/trades/{stockTicker}',
      tags: ['stocks:trades'],
      summary: 'Trades',
      description: 'Get trades for a ticker symbol in a given time range.',
      successDescription: 'A list of trades.',
    })
    .input(
      type({
        stockTicker: type('string'),
        'timestamp?': type('string'),
        'timestamp.gte?': type('string'),
        'timestamp.gt?': type('string'),
        'timestamp.lte?': type('string'),
        'timestamp.lt?': type('string'),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': type("'timestamp'"),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            'correction?': type('number.integer').describe('The trade correction indicator.'),
            decimal_size: type('string').describe(
              'The size of the trade including the fractional component. This is represented as a decimal string.',
            ),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            id: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number').describe('The size of a trade (also known as volume).'),
            'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            ),
            'trf_id?': type('number.integer').describe(
              'The ID for the Trade Reporting Facility where the trade took place.',
            ),
            'trf_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ),
  getVXReferenceIpos: oc
    .route({
      method: 'GET',
      path: '/vX/reference/ipos',
      tags: ['reference:stocks:ipos'],
      summary: 'IPOs',
      description:
        'The IPOs API provides access to detailed information about Initial Public Offerings (IPOs), including both upcoming and historical events. With this API, you can query for a comprehensive list of IPOs, along with key details such as the issuer name, ticker symbol, ISIN, IPO date, number of shares offered, expected price range, and final offering price. You can filter the results by status to focus on new, rumors, pending, historical, and more.',
      successDescription: 'A list of IPO events.',
    })
    .input(
      type({
        'ticker?': type('string'),
        'us_code?': type('string'),
        'isin?': type('string'),
        'listing_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ipo_status?': type(
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        ),
        'listing_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'listing_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'listing_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'listing_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type.enumerated(
          'listing_date',
          'ticker',
          'last_updated',
          'security_type',
          'issuer_name',
          'currency_code',
          'isin',
          'us_code',
          'final_issue_price',
          'min_shares_offered',
          'max_shares_offered',
          'lowest_offer_price',
          'highest_offer_price',
          'total_offer_size',
          'shares_outstanding',
          'primary_exchange',
          'lot_size',
          'security_description',
          'ipo_status',
          'announced_date',
        ),
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'announced_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date when the IPO event was announced.'),
            'currency_code?': type('string').describe('Underlying currency of the security.'),
            'final_issue_price?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The price set by the company and its underwriters before the IPO goes live.',
              ),
            'highest_offer_price?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The highest price within the IPO price range that the company might use to price the shares.',
              ),
            ipo_status: type(
              "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
            ).describe(
              'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
            ),
            'isin?': type('string').describe(
              'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
            ),
            issuer_name: type('string').describe('Name of issuer.'),
            last_updated: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date when the IPO event was last modified.'),
            'listing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('First trading date for the newly listed entity.'),
            'lot_size?': type('number').describe(
              'The minimum number of shares that can be bought or sold in a single transaction.',
            ),
            'lowest_offer_price?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
              ),
            'max_shares_offered?': type('number').describe(
              'The upper limit of the shares that the company is offering to investors.',
            ),
            'min_shares_offered?': type('number').describe(
              'The lower limit of shares that the company is willing to sell in the IPO.',
            ),
            'primary_exchange?': type('string').describe(
              'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
            ),
            'security_description?': type('string').describe('Description of the security.'),
            security_type: type('string').describe(
              'The classification of the stock. For example, "CS" stands for Common Stock.',
            ),
            'shares_outstanding?': type('number').describe(
              'The total number of shares that the company has issued and are held by investors.',
            ),
            ticker: type('string').describe('The ticker symbol of the IPO event.'),
            'total_offer_size?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The total amount raised by the company for IPO.'),
            'us_code?': type('string').describe(
              'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
  getVXReferenceTickersIdEvents: oc
    .route({
      method: 'GET',
      path: '/vX/reference/tickers/{id}/events',
      tags: ['reference:tickers:get'],
      summary: 'Ticker Events',
      description:
        'Get a timeline of events for the entity associated with the given ticker, CUSIP, or Composite FIGI.',
      successDescription: 'Ticker Events.',
    })
    .input(type({ id: type('string'), 'types?': type('string') }))
    .output(
      type({
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type({
          'events?': type(
            type({
              date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The date the event took place'),
              event_type: type('string').describe('The type of historical event for the asset'),
              'ticker_change?': type({
                'ticker?': type('string').describe('A ticker symbol'),
              }).describe('Details about a ticker change'),
            }),
          )
            .array()
            .describe('An array of event containing the requested data.'),
          'name?': type('string').describe('The name of the asset.'),
        }).describe('Contains the requested event data for the specified ticker.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    ),
}
