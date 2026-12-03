import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOptionsV1AdminMessages = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1Analytics = os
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
          'delta?': type('number').describe('Change in option price per $1 move in the underlying'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1AnalyticsExpiration = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1AnalyticsStrike = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1AnalyticsUnderlying = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1Exchanges = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1OpenInterest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1OpenInterestUnderlying = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV1UnusualTrades = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV3QuotesTicker = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOptionsV3TradesTicker = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
