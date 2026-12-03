import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      timestamp: v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      exchange: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'timestamp.asc')),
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
            exchange: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The exchange ID. See Exchanges mapping for details.'),
            ),
            id: v.pipe(
              v.string(),
              v.description(
                'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('The administrative message text as distributed by OPRA.'),
            ),
            retransmission: v.optional(
              v.pipe(
                v.boolean(),
                v.description('True if this record was retransmitted. Omitted when false.'),
              ),
            ),
            sequence_number: v.pipe(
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
                'The sequence number represents the sequence in which admin events happened. These are increasing and unique, but will not always be sequential.',
              ),
            ),
            timestamp: v.pipe(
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
              v.description('The SIP timestamp in Unix nanoseconds.'),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      underlying_ticker: v.optional(v.string()),
      'underlying_ticker.any_of': v.optional(v.string()),
      expiration_date: v.optional(v.string()),
      contract_type: v.optional(v.picklist(['call', 'put'])),
      'contract_type.any_of': v.optional(v.picklist(['call', 'put'])),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'date.desc')),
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
            ask: v.optional(
              v.pipe(v.number(), v.description('NBBO ask 15 minutes before the close')),
            ),
            bid: v.optional(
              v.pipe(v.number(), v.description('NBBO bid 15 minutes before the close')),
            ),
            contract_type: v.pipe(v.string(), v.description('call or put')),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('The trading date the values reflect'),
            ),
            delta: v.optional(
              v.pipe(
                v.number(),
                v.description('Change in option price per $1 move in the underlying'),
              ),
            ),
            dividend_yield: v.pipe(
              v.number(),
              v.description(
                'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
              ),
            ),
            exercise_style: v.pipe(v.string(), v.description('american or european')),
            expiration_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Contract expiration date'),
            ),
            gamma: v.optional(
              v.pipe(v.number(), v.description('Change in delta per $1 move in the underlying')),
            ),
            implied_volatility: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Annualized implied volatility solved against option_price, as a decimal (0.48 means 48%). Null when the solver cannot produce a value',
                ),
              ),
            ),
            model: v.pipe(v.string(), v.description('Pricing model: binomial')),
            open_interest: v.optional(
              v.pipe(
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
                  "Open interest as published the morning of date, for the prior trading day's close",
                ),
              ),
            ),
            option_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The option price the solver used: the NBBO midpoint 15 minutes before the close',
                ),
              ),
            ),
            quote_timestamp: v.optional(
              v.pipe(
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
                v.description('Nanosecond timestamp of the NBBO used'),
              ),
            ),
            rho: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Change in option price per 1 percentage point move in the risk-free rate',
                ),
              ),
            ),
            risk_free_rate: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Annualized Treasury yield at the option's maturity, interpolated on the curve published before date, as a decimal",
                ),
              ),
            ),
            root: v.optional(v.pipe(v.string(), v.description('Option root symbol'))),
            strike_price: v.pipe(v.number(), v.description('Contract strike price')),
            theta: v.optional(
              v.pipe(v.number(), v.description('Change in option price per calendar day')),
            ),
            ticker: v.pipe(
              v.string(),
              v.description(
                'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
              ),
            ),
            underlying_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
                ),
              ),
            ),
            underlying_ticker: v.optional(v.pipe(v.string(), v.description('Underlying symbol'))),
            underlying_timestamp: v.optional(
              v.pipe(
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
                v.description('Nanosecond timestamp of the underlying price used'),
              ),
            ),
            vega: v.optional(
              v.pipe(
                v.number(),
                v.description('Change in option price per 1 point move in implied volatility'),
              ),
            ),
            volume: v.pipe(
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
              v.description('Contracts traded on date'),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      underlying_ticker: v.optional(v.string()),
      'underlying_ticker.any_of': v.optional(v.string()),
      expiration_date: v.optional(v.string()),
      'expiration_date.gt': v.optional(v.string()),
      'expiration_date.gte': v.optional(v.string()),
      'expiration_date.lt': v.optional(v.string()),
      'expiration_date.lte': v.optional(v.string()),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'date.desc')),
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
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
              ),
            ),
            delta_exposure: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
                ),
              ),
            ),
            excluded_open_interest: v.optional(
              v.pipe(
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
                  'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
                ),
              ),
            ),
            expiration_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The expiration date of the contracts (formatted as YYYY-MM-DD).'),
              ),
            ),
            gamma_exposure: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
                ),
              ),
            ),
            gamma_exposure_calls: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
                ),
              ),
            ),
            gamma_exposure_puts: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
                ),
              ),
            ),
            max_pain: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The strike price at which the open contracts of this expiration date have the smallest total value if the underlying asset settles there. Every strike price of the expiration date is a candidate. If strike prices tie, the lower one. Null if the expiration date has no open interest.',
                ),
              ),
            ),
            open_interest: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_calls: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_puts: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_with_greeks: v.optional(
              v.pipe(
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
                  'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
                ),
              ),
            ),
            underlying_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract of the expiration date has Greeks.',
                ),
              ),
            ),
            underlying_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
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
    v.object({
      underlying_ticker: v.optional(v.string()),
      'underlying_ticker.any_of': v.optional(v.string()),
      strike_price: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'strike_price.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'strike_price.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'strike_price.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'strike_price.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'date.desc')),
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
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
              ),
            ),
            delta_exposure: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
                ),
              ),
            ),
            excluded_open_interest: v.optional(
              v.pipe(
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
                  'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
                ),
              ),
            ),
            gamma_exposure: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
                ),
              ),
            ),
            gamma_exposure_calls: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
                ),
              ),
            ),
            gamma_exposure_puts: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
                ),
              ),
            ),
            open_interest: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_calls: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_puts: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_with_greeks: v.optional(
              v.pipe(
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
                  'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
                ),
              ),
            ),
            strike_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The strike price. The values sum the contracts of all expiration dates at this strike price.',
                ),
              ),
            ),
            underlying_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract at this strike price has Greeks.',
                ),
              ),
            ),
            underlying_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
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
    v.object({
      underlying_ticker: v.optional(v.string()),
      'underlying_ticker.any_of': v.optional(v.string()),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'date.desc')),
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
            call_wall: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The strike price at or above underlying_price with the largest call gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no call contract at or above underlying_price has gamma exposure.',
                ),
              ),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
              ),
            ),
            delta_exposure: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
                ),
              ),
            ),
            excluded_open_interest: v.optional(
              v.pipe(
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
                  'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
                ),
              ),
            ),
            gamma_exposure: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
                ),
              ),
            ),
            gamma_exposure_calls: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
                ),
              ),
            ),
            gamma_exposure_puts: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
                ),
              ),
            ),
            gamma_flip: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The price where the running sum of net gamma exposure changes sign. The sum runs over the strike prices from the lowest up, and the price is interpolated linearly between the two adjacent strike prices. If the sum changes sign more than once, the crossing nearest underlying_price. Strike prices without gamma exposure are skipped. Null if the sum does not change sign.',
                ),
              ),
            ),
            open_interest: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_calls: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_puts: v.optional(
              v.pipe(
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
                  'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
                ),
              ),
            ),
            open_interest_with_greeks: v.optional(
              v.pipe(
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
                  'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
                ),
              ),
            ),
            put_call_ratio: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'open_interest_puts divided by open_interest_calls. Null if there is no call open interest.',
                ),
              ),
            ),
            put_wall: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The strike price at or below underlying_price with the most negative put gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no put contract at or below underlying_price has gamma exposure.',
                ),
              ),
            ),
            underlying_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract has Greeks.',
                ),
              ),
            ),
            underlying_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
            acronym: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Exchange acronym or short name (e.g., 'ISE', 'GEMX') - may be null for some venues.",
                ),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description('Numeric identifier for the options trading venue or exchange.'),
            ),
            locale: v.pipe(v.string(), v.description('Geographic location code.')),
            mic: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Market Identifier Code (MIC) - ISO 10383 standard four-character code identifying the specific options market.',
                ),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('Full official name of the options exchange or trading venue.'),
            ),
            operating_mic: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Operating Market Identifier Code - identifies the parent organization or operating entity.',
                ),
              ),
            ),
            participant_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Single-character participant identifier used in consolidator market data feeds and options trade reporting.',
                ),
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                "Type of venue: 'exchange' for options exchanges, 'SIP' for Securities Information Processors like OPRA (Options Price Reporting Authority).",
              ),
            ),
            url: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Official website URL of the organization operating the options exchange.',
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
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      root: v.optional(v.string()),
      'root.any_of': v.optional(v.string()),
      'root.gt': v.optional(v.string()),
      'root.gte': v.optional(v.string()),
      'root.lt': v.optional(v.string()),
      'root.lte': v.optional(v.string()),
      contract_type: v.optional(v.picklist(['call', 'put'])),
      'contract_type.any_of': v.optional(v.picklist(['call', 'put'])),
      expiration_date: v.optional(v.string()),
      'expiration_date.gt': v.optional(v.string()),
      'expiration_date.gte': v.optional(v.string()),
      'expiration_date.lt': v.optional(v.string()),
      'expiration_date.lte': v.optional(v.string()),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'date.desc')),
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
            contract_type: v.optional(
              v.pipe(v.string(), v.description('The contract type. Possible values: call, put.')),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
              ),
            ),
            expiration_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date the contract expires (formatted as YYYY-MM-DD).'),
              ),
            ),
            open_interest: v.optional(
              v.pipe(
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
                  'The number of outstanding contracts that have not been closed or exercised, as of the last open interest update of the day.',
                ),
              ),
            ),
            root: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
                ),
              ),
            ),
            strike_price: v.optional(
              v.pipe(v.number(), v.description('The strike price of the contract.')),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The options ticker symbol (e.g., O:SPY260123C00687000).'),
            ),
            underlying_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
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
    v.object({
      underlying_ticker: v.optional(v.string()),
      'underlying_ticker.any_of': v.optional(v.string()),
      'underlying_ticker.gt': v.optional(v.string()),
      'underlying_ticker.gte': v.optional(v.string()),
      'underlying_ticker.lt': v.optional(v.string()),
      'underlying_ticker.lte': v.optional(v.string()),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'date.desc')),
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
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
              ),
            ),
            open_interest: v.optional(
              v.pipe(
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
                v.description('Total open interest across every contract on the underlying.'),
              ),
            ),
            open_interest_calls: v.pipe(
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
              v.description("Total open interest across the underlying's call contracts."),
            ),
            open_interest_puts: v.pipe(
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
              v.description("Total open interest across the underlying's put contracts."),
            ),
            underlying_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ticker of the underlying (e.g., SPX). Totals cover every root on the underlying, so weekly roots (SPXW) and roots adjusted after a corporate action (AMCR1) are included.',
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
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      sip_timestamp: v.optional(v.string()),
      'sip_timestamp.gt': v.optional(v.string()),
      'sip_timestamp.gte': v.optional(v.string()),
      'sip_timestamp.lt': v.optional(v.string()),
      'sip_timestamp.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'sip_timestamp.desc')),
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
            conditions: v.optional(
              v.pipe(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
                v.description(
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                ),
              ),
            ),
            exchange: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
            ),
            flags: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'The unusual-activity cases the trade meets, as a list. Values: block_premium (notional premium of $100,000 or more), block_size (1,000 contracts or more), iso (intermarket sweep, condition 219). A trade that meets several cases carries every matching flag.',
                ),
              ),
            ),
            price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole contract of this trade.',
                ),
              ),
            ),
            root: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
                ),
              ),
            ),
            sequence_number: v.pipe(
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
                'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              ),
            ),
            sip_timestamp: v.pipe(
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
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            ),
            size: v.optional(
              v.pipe(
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
                v.description('The size of a trade (also known as volume), in contracts.'),
              ),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The options ticker symbol (e.g., O:SPY260123C00687000).'),
            ),
            underlying_ticker: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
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
    v.object({
      ticker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'timestamp.desc')),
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
            ask_exchange: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The exchange ID reporting the ask side of the quote.'),
            ),
            ask_price: v.pipe(v.number(), v.description('The ask price.')),
            ask_size: v.pipe(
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
              v.description('The size available at the ask price.'),
            ),
            bid_exchange: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The exchange ID reporting the bid side of the quote.'),
            ),
            bid_price: v.pipe(v.number(), v.description('The bid price.')),
            bid_size: v.pipe(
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
              v.description('The size available at the bid price.'),
            ),
            sequence_number: v.pipe(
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
                'The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              ),
            ),
            sip_timestamp: v.optional(
              v.pipe(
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
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                ),
              ),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The options ticker symbol (e.g., O:SPY260123C00687000).'),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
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
    v.object({
      ticker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'timestamp.desc')),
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
            conditions: v.optional(
              v.pipe(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
                v.description(
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                ),
              ),
            ),
            exchange: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The exchange ID.'),
            ),
            participant_timestamp: v.optional(
              v.pipe(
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
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
                ),
              ),
            ),
            price: v.pipe(
              v.number(),
              v.description(
                'The price of the trade. This is the actual dollar value per whole contract of this trade.',
              ),
            ),
            sequence_number: v.optional(
              v.pipe(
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
                  'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
                ),
              ),
            ),
            sip_timestamp: v.optional(
              v.pipe(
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
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                ),
              ),
            ),
            size: v.pipe(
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
              v.description('The size of a trade (also known as volume).'),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The options ticker symbol (e.g., O:SPY260123C00687000).'),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
