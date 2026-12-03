import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const futuresRouter = t.router({
  getFuturesV1AggsTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.String,
          resolution: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1session'))),
          window_start: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          'window_start.gte': Schema.optionalKey(Schema.String),
          'window_start.gt': Schema.optionalKey(Schema.String),
          'window_start.lte': Schema.optionalKey(Schema.String),
          'window_start.lt': Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['window_start.asc', 'window_start.desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('window_start.desc')))
            .annotate({ jsonSchemaExamples: ['window_start.desc'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, the URL to the next page of results.',
            }),
          ),
          results: Schema.Array(
            Schema.Struct({
              close: Schema.Number.annotate({
                description: 'The last price within the timeframe.',
              }),
              dollar_volume: Schema.Number.annotate({
                description:
                  'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
              }),
              high: Schema.Number.annotate({
                description: 'The highest price within the timeframe.',
              }),
              low: Schema.Number.annotate({
                description: 'The lowest price within the timeframe.',
              }),
              open: Schema.Number.annotate({
                description: 'The opening price within the timeframe.',
              }),
              session_end_date: Schema.String.annotate({
                description:
                  "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
              }),
              settlement_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
                }),
              ),
              ticker: Schema.String.annotate({ description: 'The ticker for the contract.' }),
              transactions: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The number of transactions that occurred within the timeframe.',
                }),
              volume: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The number of contracts that traded within the timeframe.',
                }),
              window_start: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The timestamp of the beginning of the candlestick’s aggregation window.',
                }),
            }),
          ),
          status: Schema.String.annotate({ description: 'The status of the response.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1Contracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          provider_id: Schema.optionalKey(Schema.String),
          provider_product_id: Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          'type.any_of': Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          first_trade_date: Schema.optionalKey(Schema.String),
          'first_trade_date.gt': Schema.optionalKey(Schema.String),
          'first_trade_date.gte': Schema.optionalKey(Schema.String),
          'first_trade_date.lt': Schema.optionalKey(Schema.String),
          'first_trade_date.lte': Schema.optionalKey(Schema.String),
          last_trade_date: Schema.optionalKey(Schema.String),
          'last_trade_date.gt': Schema.optionalKey(Schema.String),
          'last_trade_date.gte': Schema.optionalKey(Schema.String),
          'last_trade_date.lt': Schema.optionalKey(Schema.String),
          'last_trade_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product_code.asc'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              active: Schema.Boolean.annotate({
                description:
                  'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
              }),
              date: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({
                description:
                  'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
              }),
              days_to_maturity: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      "The number of calendar days between the 'date' and the contract's final settlement date.",
                  }),
              ),
              first_trade_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The first day on which the contract was tradeable.' }),
              ),
              group_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
                }),
              ),
              last_trade_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The last day on which the contract was tradeable.' }),
              ),
              max_order_quantity: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'The maximum order quantity.' }),
              ),
              min_order_quantity: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'The minimum order quantity.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of this contract.' }),
              ),
              product_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The identifier for the contract's product.",
                }),
              ),
              provider_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
                }),
              ),
              provider_product_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
                }),
              ),
              settlement_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The date on which this contract settles.' }),
              ),
              settlement_tick_size: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The tick size for settlement.' }),
              ),
              spread_tick_size: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The tick size for spreads.' }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ticker for the contract.' }),
              ),
              trade_tick_size: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The tick size for trades.' }),
              ),
              trading_venue: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The trading venue (MIC) for the exchange on which this contract trades.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1Exchanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              acronym: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
                }),
              ),
              id: Schema.String.annotate({
                description: 'Numeric identifier for the futures exchange or trading venue.',
              }),
              locale: Schema.String.annotate({
                description: 'Geographic location code where the exchange operates.',
              }),
              mic: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
                }),
              ),
              name: Schema.String.annotate({
                description:
                  "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
              }),
              operating_mic: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Operating Market Identifier Code for the futures exchange.',
                }),
              ),
              type: Schema.String.annotate({
                description:
                  "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Official website URL of the futures exchange organization.',
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1MarketStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              market_event: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The current status of the market for the product.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the futures product.' }),
              ),
              product_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The product code of the futures contracts for which you want statuses.',
                }),
              ),
              session_end_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The trading date for the current session.' }),
              ),
              timestamp: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The timestamp for the given market event.',
                }),
              ),
              trading_venue: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The trading venue (MIC) for the exchange on which the corresponding product trades.',
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          'name.any_of': Schema.optionalKey(Schema.String),
          'name.gt': Schema.optionalKey(Schema.String),
          'name.gte': Schema.optionalKey(Schema.String),
          'name.lt': Schema.optionalKey(Schema.String),
          'name.lte': Schema.optionalKey(Schema.String),
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          provider_id: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          trading_venue: Schema.optionalKey(Schema.String),
          'trading_venue.any_of': Schema.optionalKey(Schema.String),
          'trading_venue.gt': Schema.optionalKey(Schema.String),
          'trading_venue.gte': Schema.optionalKey(Schema.String),
          'trading_venue.lt': Schema.optionalKey(Schema.String),
          'trading_venue.lte': Schema.optionalKey(Schema.String),
          sector: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          'sector.any_of': Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          sub_sector: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          'sub_sector.any_of': Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          asset_class: Schema.optionalKey(
            Schema.Literals(['alt_investment', 'commodity', 'financials']),
          ),
          'asset_class.any_of': Schema.optionalKey(
            Schema.Literals(['alt_investment', 'commodity', 'financials']),
          ),
          asset_sub_class: Schema.optionalKey(
            Schema.Literals([
              'agricultural',
              'commodity_index',
              'energy',
              'equity',
              'foreign_exchange',
              'freight',
              'housing',
              'interest_rate',
              'metals',
              'weather',
            ]),
          ),
          'asset_sub_class.any_of': Schema.optionalKey(
            Schema.Literals([
              'agricultural',
              'commodity_index',
              'energy',
              'equity',
              'foreign_exchange',
              'freight',
              'housing',
              'interest_rate',
              'metals',
              'weather',
            ]),
          ),
          type: Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          'type.any_of': Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date.asc'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              asset_class: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The asset class to which the product belongs.',
                }),
              ),
              asset_sub_class: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The asset sub-class to which the product belongs.',
                }),
              ),
              clearing_symbol: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The clearing symbol assigned to this product by the exchange's clearing house.",
                }),
              ),
              clearing_venue: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The exchange identifier for the clearing house that clears this product's contracts.",
                }),
              ),
              date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
                }),
              ),
              last_updated: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The date and time at which this product was last updated.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The full name of the product.' }),
              ),
              price_quotation: Schema.optionalKey(
                Schema.String.annotate({ description: 'The quoted price for this product.' }),
              ),
              product_code: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier for the product.' }),
              ),
              provider_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
                }),
              ),
              sector: Schema.optionalKey(
                Schema.String.annotate({ description: 'The sector to which the product belongs.' }),
              ),
              settlement_currency_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The currency in which this product settles.',
                }),
              ),
              settlement_method: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The method of settlement for this product (Financially Settled or Deliverable).',
                }),
              ),
              settlement_type: Schema.optionalKey(
                Schema.String.annotate({ description: 'The type of settlement for this product.' }),
              ),
              strategy_type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
                }),
              ),
              sub_sector: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The sub-sector to which the product belongs.',
                }),
              ),
              trade_currency_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The currency in which this product's contracts trade.",
                }),
              ),
              trading_venue: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The trading venue (MIC) for the exchange on which this product's contracts trade.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
                }),
              ),
              unit_of_measure: Schema.optionalKey(
                Schema.String.annotate({ description: 'The unit of measure for this product.' }),
              ),
              unit_of_measure_qty: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description: 'The quantity of the unit of measure for this product.',
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1QuotesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          session_end_date: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('timestamp.desc'))),
          ticker: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              ask_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
                }),
              ),
              ask_size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The quote size represents the number of futures contracts available at the given ask price.',
                }),
              ),
              ask_timestamp: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'The time when the ask price was submitted to the exchange.',
                  }),
              ),
              bid_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
                }),
              ),
              bid_size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The quote size represents the number of futures contracts available at the given bid price.',
                }),
              ),
              bid_timestamp: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'The time when the bid price was submitted to the exchange.',
                  }),
              ),
              channel: Schema.Number.check(Schema.isInt32()).annotate({
                description: 'The CME multicast channel this event was sourced from.',
              }),
              report_sequence: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'The reporting sequence number.' }),
              sequence_number: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The unique sequence number assigned to this quote by the exchange.',
                }),
              session_end_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
                }),
              ),
              ticker: Schema.String.annotate({
                description:
                  'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
              }),
              timestamp: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The time when the quote was generated at the exchange to nanosecond precision.',
                }),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1Schedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          session_end_date: Schema.optionalKey(Schema.String),
          'session_end_date.gt': Schema.optionalKey(Schema.String),
          'session_end_date.gte': Schema.optionalKey(Schema.String),
          'session_end_date.lt': Schema.optionalKey(Schema.String),
          'session_end_date.lte': Schema.optionalKey(Schema.String),
          trading_venue: Schema.optionalKey(Schema.String),
          'trading_venue.any_of': Schema.optionalKey(Schema.String),
          'trading_venue.gt': Schema.optionalKey(Schema.String),
          'trading_venue.gte': Schema.optionalKey(Schema.String),
          'trading_venue.lt': Schema.optionalKey(Schema.String),
          'trading_venue.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product_code.asc'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              event: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The type of session on the given trading date.',
                }),
              ),
              product_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The product code of the futures contract.',
                }),
              ),
              product_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the futures product to which this schedule applies.',
                }),
              ),
              session_end_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The timestamp for the given market event.' }),
              ),
              trading_venue: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The trading venue (MIC) for the exchange on which this schedule's product trades.",
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1Snapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ticker.asc'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              details: Schema.Struct({
                product_code: Schema.optionalKey(Schema.String),
                settlement_date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'The day that this contract is settled.' }),
                ),
                ticker: Schema.optionalKey(Schema.String),
              }),
              last_minute: Schema.optionalKey(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The price at the end of the minute bar.',
                    }),
                  ),
                  high: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The highest price reached in the minute bar.',
                    }),
                  ),
                  last_updated: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          'The timestamp indicating the most recent update to the minute bar.',
                      }),
                  ),
                  low: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The lowest price reached in the minute bar.',
                    }),
                  ),
                  open: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The opening price at the start of the minute bar.',
                    }),
                  ),
                  timeframe: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                    }),
                  ),
                  volume: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of contracts traded in the minute bar.',
                    }),
                  ),
                }),
              ),
              last_quote: Schema.optionalKey(
                Schema.Struct({
                  ask: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The lowest price a seller is willing to accept.',
                    }),
                  ),
                  ask_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'The number of contracts available at the ask price.',
                    }),
                  ),
                  ask_timestamp: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description: 'The time when the best ask price was last updated.',
                      }),
                  ),
                  bid: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The highest price a buyer is willing to pay.',
                    }),
                  ),
                  bid_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'The number of contracts available at the bid price.',
                    }),
                  ),
                  bid_timestamp: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description: 'The time when the best bid price was last updated.',
                      }),
                  ),
                  last_updated: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          'The time when the quote was generated at the exchange to nanosecond precision.',
                      }),
                  ),
                  timeframe: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                    }),
                  ),
                }),
              ),
              last_trade: Schema.optionalKey(
                Schema.Struct({
                  last_updated: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          'The time when the trade was generated at the exchange to nanosecond precision.',
                      }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                    }),
                  ),
                  size: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          'The total number of contracts exchanged between buyers and sellers on a given trade.',
                      }),
                  ),
                  timeframe: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                    }),
                  ),
                }),
              ),
              session: Schema.optionalKey(
                Schema.Struct({
                  change: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The change in price during this session.',
                    }),
                  ),
                  change_percent: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The percentage change in price during this session.',
                    }),
                  ),
                  close: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The price at the end of the session.' }),
                  ),
                  high: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The highest price reached in the session.',
                    }),
                  ),
                  low: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The lowest price reached in the session.',
                    }),
                  ),
                  open: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The opening price at the start of the session.',
                    }),
                  ),
                  previous_settlement: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The settlement price of the previous session.',
                    }),
                  ),
                  settlement_price: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The final settlement price at the end of the session.',
                    }),
                  ),
                  volume: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of contracts traded in the session.',
                    }),
                  ),
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuturesV1TradesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          session_end_date: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('timestamp.desc'))),
          ticker: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              channel: Schema.Number.check(Schema.isInt32()).annotate({
                description: 'The CME multicast channel this event was sourced from.',
              }),
              price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                }),
              ),
              report_sequence: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'The reporting sequence number.' }),
              sequence_number: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'The unique sequence number assigned to this trade.' }),
              session_end_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total number of contracts exchanged between buyers and sellers on a given trade.',
                  }),
              ),
              ticker: Schema.String.annotate({
                description:
                  'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
              }),
              timestamp: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The time when the trade was generated at the exchange to nanosecond precision.',
                }),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
