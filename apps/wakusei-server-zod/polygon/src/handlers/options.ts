import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      timestamp: z.string().exactOptional(),
      'timestamp.gt': z.string().exactOptional(),
      'timestamp.gte': z.string().exactOptional(),
      'timestamp.lt': z.string().exactOptional(),
      'timestamp.lte': z.string().exactOptional(),
      exchange: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(1000)
        .exactOptional(),
      sort: z.string().default('timestamp.asc').exactOptional(),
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
            exchange: z
              .int32()
              .meta({ description: 'The exchange ID. See Exchanges mapping for details.' }),
            id: z
              .string()
              .meta({
                description:
                  'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
              }),
            message: z
              .string()
              .meta({ description: 'The administrative message text as distributed by OPRA.' }),
            retransmission: z
              .boolean()
              .meta({ description: 'True if this record was retransmitted. Omitted when false.' })
              .exactOptional(),
            sequence_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The sequence number represents the sequence in which admin events happened. These are increasing and unique, but will not always be sequential.',
              }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The SIP timestamp in Unix nanoseconds.' }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string().exactOptional(),
      'ticker.any_of': z.string().exactOptional(),
      underlying_ticker: z.string().exactOptional(),
      'underlying_ticker.any_of': z.string().exactOptional(),
      expiration_date: z.string().exactOptional(),
      contract_type: z.enum(['call', 'put']).exactOptional(),
      'contract_type.any_of': z.enum(['call', 'put']).exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(1000)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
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
            ask: z
              .number()
              .meta({ description: 'NBBO ask 15 minutes before the close' })
              .exactOptional(),
            bid: z
              .number()
              .meta({ description: 'NBBO bid 15 minutes before the close' })
              .exactOptional(),
            contract_type: z.string().meta({ description: 'call or put' }),
            date: z.iso.date().meta({ description: 'The trading date the values reflect' }),
            delta: z
              .number()
              .meta({ description: 'Change in option price per $1 move in the underlying' })
              .exactOptional(),
            dividend_yield: z
              .number()
              .meta({
                description:
                  'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
              }),
            exercise_style: z.string().meta({ description: 'american or european' }),
            expiration_date: z.iso.date().meta({ description: 'Contract expiration date' }),
            gamma: z
              .number()
              .meta({ description: 'Change in delta per $1 move in the underlying' })
              .exactOptional(),
            implied_volatility: z
              .number()
              .meta({
                description:
                  'Annualized implied volatility solved against option_price, as a decimal (0.48 means 48%). Null when the solver cannot produce a value',
              })
              .exactOptional(),
            model: z.string().meta({ description: 'Pricing model: binomial' }),
            open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  "Open interest as published the morning of date, for the prior trading day's close",
              })
              .exactOptional(),
            option_price: z
              .number()
              .meta({
                description:
                  'The option price the solver used: the NBBO midpoint 15 minutes before the close',
              })
              .exactOptional(),
            quote_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Nanosecond timestamp of the NBBO used' })
              .exactOptional(),
            rho: z
              .number()
              .meta({
                description:
                  'Change in option price per 1 percentage point move in the risk-free rate',
              })
              .exactOptional(),
            risk_free_rate: z
              .number()
              .meta({
                description:
                  "Annualized Treasury yield at the option's maturity, interpolated on the curve published before date, as a decimal",
              })
              .exactOptional(),
            root: z.string().meta({ description: 'Option root symbol' }).exactOptional(),
            strike_price: z.number().meta({ description: 'Contract strike price' }),
            theta: z
              .number()
              .meta({ description: 'Change in option price per calendar day' })
              .exactOptional(),
            ticker: z
              .string()
              .meta({
                description:
                  'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
              }),
            underlying_price: z
              .number()
              .meta({
                description:
                  'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
              })
              .exactOptional(),
            underlying_ticker: z
              .string()
              .meta({ description: 'Underlying symbol' })
              .exactOptional(),
            underlying_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Nanosecond timestamp of the underlying price used' })
              .exactOptional(),
            vega: z
              .number()
              .meta({
                description: 'Change in option price per 1 point move in implied volatility',
              })
              .exactOptional(),
            volume: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Contracts traded on date' }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      underlying_ticker: z.string().exactOptional(),
      'underlying_ticker.any_of': z.string().exactOptional(),
      expiration_date: z.string().exactOptional(),
      'expiration_date.gt': z.string().exactOptional(),
      'expiration_date.gte': z.string().exactOptional(),
      'expiration_date.lt': z.string().exactOptional(),
      'expiration_date.lte': z.string().exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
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
            date: z.iso
              .date()
              .meta({
                description:
                  "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
              }),
            delta_exposure: z
              .number()
              .meta({
                description:
                  'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
              })
              .exactOptional(),
            excluded_open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
              })
              .exactOptional(),
            expiration_date: z.iso
              .date()
              .meta({
                description: 'The expiration date of the contracts (formatted as YYYY-MM-DD).',
              })
              .exactOptional(),
            gamma_exposure: z
              .number()
              .meta({
                description:
                  'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
              })
              .exactOptional(),
            gamma_exposure_calls: z
              .number()
              .meta({
                description:
                  'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
              })
              .exactOptional(),
            gamma_exposure_puts: z
              .number()
              .meta({
                description:
                  'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
              })
              .exactOptional(),
            max_pain: z
              .number()
              .meta({
                description:
                  'The strike price at which the open contracts of this expiration date have the smallest total value if the underlying asset settles there. Every strike price of the expiration date is a candidate. If strike prices tie, the lower one. Null if the expiration date has no open interest.',
              })
              .exactOptional(),
            open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_calls: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_puts: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_with_greeks: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
              })
              .exactOptional(),
            underlying_price: z
              .number()
              .meta({
                description:
                  'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract of the expiration date has Greeks.',
              })
              .exactOptional(),
            underlying_ticker: z
              .string()
              .meta({
                description:
                  'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      underlying_ticker: z.string().exactOptional(),
      'underlying_ticker.any_of': z.string().exactOptional(),
      strike_price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'strike_price.gt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'strike_price.gte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'strike_price.lt': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'strike_price.lte': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(1000)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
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
            date: z.iso
              .date()
              .meta({
                description:
                  "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
              }),
            delta_exposure: z
              .number()
              .meta({
                description:
                  'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
              })
              .exactOptional(),
            excluded_open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
              })
              .exactOptional(),
            gamma_exposure: z
              .number()
              .meta({
                description:
                  'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
              })
              .exactOptional(),
            gamma_exposure_calls: z
              .number()
              .meta({
                description:
                  'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
              })
              .exactOptional(),
            gamma_exposure_puts: z
              .number()
              .meta({
                description:
                  'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
              })
              .exactOptional(),
            open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_calls: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_puts: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_with_greeks: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
              })
              .exactOptional(),
            strike_price: z
              .number()
              .meta({
                description:
                  'The strike price. The values sum the contracts of all expiration dates at this strike price.',
              })
              .exactOptional(),
            underlying_price: z
              .number()
              .meta({
                description:
                  'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract at this strike price has Greeks.',
              })
              .exactOptional(),
            underlying_ticker: z
              .string()
              .meta({
                description:
                  'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      underlying_ticker: z.string().exactOptional(),
      'underlying_ticker.any_of': z.string().exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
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
            call_wall: z
              .number()
              .meta({
                description:
                  'The strike price at or above underlying_price with the largest call gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no call contract at or above underlying_price has gamma exposure.',
              })
              .exactOptional(),
            date: z.iso
              .date()
              .meta({
                description:
                  "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
              }),
            delta_exposure: z
              .number()
              .meta({
                description:
                  'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
              })
              .exactOptional(),
            excluded_open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
              })
              .exactOptional(),
            gamma_exposure: z
              .number()
              .meta({
                description:
                  'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
              })
              .exactOptional(),
            gamma_exposure_calls: z
              .number()
              .meta({
                description:
                  'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
              })
              .exactOptional(),
            gamma_exposure_puts: z
              .number()
              .meta({
                description:
                  'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
              })
              .exactOptional(),
            gamma_flip: z
              .number()
              .meta({
                description:
                  'The price where the running sum of net gamma exposure changes sign. The sum runs over the strike prices from the lowest up, and the price is interpolated linearly between the two adjacent strike prices. If the sum changes sign more than once, the crossing nearest underlying_price. Strike prices without gamma exposure are skipped. Null if the sum does not change sign.',
              })
              .exactOptional(),
            open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_calls: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_puts: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
              })
              .exactOptional(),
            open_interest_with_greeks: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
              })
              .exactOptional(),
            put_call_ratio: z
              .number()
              .meta({
                description:
                  'open_interest_puts divided by open_interest_calls. Null if there is no call open interest.',
              })
              .exactOptional(),
            put_wall: z
              .number()
              .meta({
                description:
                  'The strike price at or below underlying_price with the most negative put gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no put contract at or below underlying_price has gamma exposure.',
              })
              .exactOptional(),
            underlying_price: z
              .number()
              .meta({
                description:
                  'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract has Greeks.',
              })
              .exactOptional(),
            underlying_ticker: z
              .string()
              .meta({
                description:
                  'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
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
            acronym: z
              .string()
              .meta({
                description:
                  "Exchange acronym or short name (e.g., 'ISE', 'GEMX') - may be null for some venues.",
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Numeric identifier for the options trading venue or exchange.',
              }),
            locale: z.string().meta({ description: 'Geographic location code.' }),
            mic: z
              .string()
              .meta({
                description:
                  'Market Identifier Code (MIC) - ISO 10383 standard four-character code identifying the specific options market.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'Full official name of the options exchange or trading venue.',
              }),
            operating_mic: z
              .string()
              .meta({
                description:
                  'Operating Market Identifier Code - identifies the parent organization or operating entity.',
              })
              .exactOptional(),
            participant_id: z
              .string()
              .meta({
                description:
                  'Single-character participant identifier used in consolidator market data feeds and options trade reporting.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "Type of venue: 'exchange' for options exchanges, 'SIP' for Securities Information Processors like OPRA (Options Price Reporting Authority).",
              }),
            url: z
              .string()
              .meta({
                description:
                  'Official website URL of the organization operating the options exchange.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string().exactOptional(),
      'ticker.any_of': z.string().exactOptional(),
      'ticker.gt': z.string().exactOptional(),
      'ticker.gte': z.string().exactOptional(),
      'ticker.lt': z.string().exactOptional(),
      'ticker.lte': z.string().exactOptional(),
      root: z.string().exactOptional(),
      'root.any_of': z.string().exactOptional(),
      'root.gt': z.string().exactOptional(),
      'root.gte': z.string().exactOptional(),
      'root.lt': z.string().exactOptional(),
      'root.lte': z.string().exactOptional(),
      contract_type: z.enum(['call', 'put']).exactOptional(),
      'contract_type.any_of': z.enum(['call', 'put']).exactOptional(),
      expiration_date: z.string().exactOptional(),
      'expiration_date.gt': z.string().exactOptional(),
      'expiration_date.gte': z.string().exactOptional(),
      'expiration_date.lt': z.string().exactOptional(),
      'expiration_date.lte': z.string().exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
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
            contract_type: z
              .string()
              .meta({ description: 'The contract type. Possible values: call, put.' })
              .exactOptional(),
            date: z.iso
              .date()
              .meta({
                description:
                  'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
              }),
            expiration_date: z.iso
              .date()
              .meta({ description: 'The date the contract expires (formatted as YYYY-MM-DD).' })
              .exactOptional(),
            open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The number of outstanding contracts that have not been closed or exercised, as of the last open interest update of the day.',
              })
              .exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
              })
              .exactOptional(),
            strike_price: z
              .number()
              .meta({ description: 'The strike price of the contract.' })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
            underlying_ticker: z
              .string()
              .meta({
                description:
                  "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      underlying_ticker: z.string().exactOptional(),
      'underlying_ticker.any_of': z.string().exactOptional(),
      'underlying_ticker.gt': z.string().exactOptional(),
      'underlying_ticker.gte': z.string().exactOptional(),
      'underlying_ticker.lt': z.string().exactOptional(),
      'underlying_ticker.lte': z.string().exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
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
            date: z.iso
              .date()
              .meta({
                description:
                  'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
              }),
            open_interest: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Total open interest across every contract on the underlying.' })
              .exactOptional(),
            open_interest_calls: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: "Total open interest across the underlying's call contracts." }),
            open_interest_puts: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: "Total open interest across the underlying's put contracts." }),
            underlying_ticker: z
              .string()
              .meta({
                description:
                  'The ticker of the underlying (e.g., SPX). Totals cover every root on the underlying, so weekly roots (SPXW) and roots adjusted after a corporate action (AMCR1) are included.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string().exactOptional(),
      'ticker.any_of': z.string().exactOptional(),
      'ticker.gt': z.string().exactOptional(),
      'ticker.gte': z.string().exactOptional(),
      'ticker.lt': z.string().exactOptional(),
      'ticker.lte': z.string().exactOptional(),
      sip_timestamp: z.string().exactOptional(),
      'sip_timestamp.gt': z.string().exactOptional(),
      'sip_timestamp.gte': z.string().exactOptional(),
      'sip_timestamp.lt': z.string().exactOptional(),
      'sip_timestamp.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('sip_timestamp.desc').exactOptional(),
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
            conditions: z
              .array(z.int32())
              .meta({
                description:
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              })
              .exactOptional(),
            exchange: z
              .int32()
              .meta({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              })
              .exactOptional(),
            flags: z
              .array(z.string())
              .meta({
                description:
                  'The unusual-activity cases the trade meets, as a list. Values: block_premium (notional premium of $100,000 or more), block_size (1,000 contracts or more), iso (intermarket sweep, condition 219). A trade that meets several cases carries every matching flag.',
              })
              .exactOptional(),
            price: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole contract of this trade.',
              })
              .exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
              })
              .exactOptional(),
            sequence_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              }),
            sip_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              }),
            size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The size of a trade (also known as volume), in contracts.' })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
            underlying_ticker: z
              .string()
              .meta({
                description:
                  "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string(),
      timestamp: z.string().exactOptional(),
      'timestamp.gt': z.string().exactOptional(),
      'timestamp.gte': z.string().exactOptional(),
      'timestamp.lt': z.string().exactOptional(),
      'timestamp.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(1000)
        .exactOptional(),
      sort: z.string().default('timestamp.desc').exactOptional(),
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
            ask_exchange: z
              .int32()
              .meta({ description: 'The exchange ID reporting the ask side of the quote.' }),
            ask_price: z.number().meta({ description: 'The ask price.' }),
            ask_size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The size available at the ask price.' }),
            bid_exchange: z
              .int32()
              .meta({ description: 'The exchange ID reporting the bid side of the quote.' }),
            bid_price: z.number().meta({ description: 'The bid price.' }),
            bid_size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The size available at the bid price.' }),
            sequence_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              }),
            sip_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
              })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string(),
      timestamp: z.string().exactOptional(),
      'timestamp.gt': z.string().exactOptional(),
      'timestamp.gte': z.string().exactOptional(),
      'timestamp.lt': z.string().exactOptional(),
      'timestamp.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(1000)
        .exactOptional(),
      sort: z.string().default('timestamp.desc').exactOptional(),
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
            conditions: z
              .array(z.int32())
              .meta({
                description:
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              })
              .exactOptional(),
            exchange: z.int32().meta({ description: 'The exchange ID.' }),
            participant_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
              })
              .exactOptional(),
            price: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole contract of this trade.',
              }),
            sequence_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
              })
              .exactOptional(),
            sip_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              })
              .exactOptional(),
            size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The size of a trade (also known as volume).' }),
            ticker: z
              .string()
              .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
