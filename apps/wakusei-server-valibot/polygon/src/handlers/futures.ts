import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFuturesV1AggsTicker = os
  .route({
    method: 'GET',
    path: '/futures/v1/aggs/{ticker}',
    tags: ['futures:aggregates'],
    summary: 'Aggregates',
    description: 'Get aggregates for a contract in a given time range.',
    successDescription: 'A list of aggregates.',
  })
  .input(
    v.object({
      ticker: v.string(),
      resolution: v.optional(v.optional(v.string(), '1session')),
      window_start: v.optional(v.string()),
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
      'window_start.gte': v.optional(v.string()),
      'window_start.gt': v.optional(v.string()),
      'window_start.lte': v.optional(v.string()),
      'window_start.lt': v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['window_start.asc', 'window_start.desc']), 'window_start.desc'),
          v.metadata({ examples: ['window_start.desc'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(v.string(), v.description('If present, the URL to the next page of results.')),
      ),
      results: v.array(
        v.object({
          close: v.pipe(v.number(), v.description('The last price within the timeframe.')),
          dollar_volume: v.pipe(
            v.number(),
            v.description(
              'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
            ),
          ),
          high: v.pipe(v.number(), v.description('The highest price within the timeframe.')),
          low: v.pipe(v.number(), v.description('The lowest price within the timeframe.')),
          open: v.pipe(v.number(), v.description('The opening price within the timeframe.')),
          session_end_date: v.pipe(
            v.string(),
            v.description(
              "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
            ),
          ),
          settlement_price: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
              ),
            ),
          ),
          ticker: v.pipe(v.string(), v.description('The ticker for the contract.')),
          transactions: v.pipe(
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
            v.description('The number of transactions that occurred within the timeframe.'),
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
            v.description('The number of contracts that traded within the timeframe.'),
          ),
          window_start: v.pipe(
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
              'The timestamp of the beginning of the candlestick’s aggregation window.',
            ),
          ),
        }),
      ),
      status: v.pipe(v.string(), v.description('The status of the response.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFuturesV1Contracts = os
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
    v.object({
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      product_code: v.optional(v.string()),
      'product_code.any_of': v.optional(v.string()),
      'product_code.gt': v.optional(v.string()),
      'product_code.gte': v.optional(v.string()),
      'product_code.lt': v.optional(v.string()),
      'product_code.lte': v.optional(v.string()),
      provider_id: v.optional(v.string()),
      provider_product_id: v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      type: v.optional(v.picklist(['single', 'combo'])),
      'type.any_of': v.optional(v.picklist(['single', 'combo'])),
      first_trade_date: v.optional(v.string()),
      'first_trade_date.gt': v.optional(v.string()),
      'first_trade_date.gte': v.optional(v.string()),
      'first_trade_date.lt': v.optional(v.string()),
      'first_trade_date.lte': v.optional(v.string()),
      last_trade_date: v.optional(v.string()),
      'last_trade_date.gt': v.optional(v.string()),
      'last_trade_date.gte': v.optional(v.string()),
      'last_trade_date.lt': v.optional(v.string()),
      'last_trade_date.lte': v.optional(v.string()),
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
      sort: v.optional(v.optional(v.string(), 'product_code.asc')),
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
            active: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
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
                'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
              ),
            ),
            days_to_maturity: v.optional(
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
                  "The number of calendar days between the 'date' and the contract's final settlement date.",
                ),
              ),
            ),
            first_trade_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The first day on which the contract was tradeable.'),
              ),
            ),
            group_code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
                ),
              ),
            ),
            last_trade_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The last day on which the contract was tradeable.'),
              ),
            ),
            max_order_quantity: v.optional(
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
                v.description('The maximum order quantity.'),
              ),
            ),
            min_order_quantity: v.optional(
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
                v.description('The minimum order quantity.'),
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.description('The name of this contract.'))),
            product_code: v.optional(
              v.pipe(v.string(), v.description("The identifier for the contract's product.")),
            ),
            provider_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
                ),
              ),
            ),
            provider_product_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
                ),
              ),
            ),
            settlement_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The date on which this contract settles.'),
              ),
            ),
            settlement_tick_size: v.optional(
              v.pipe(v.number(), v.description('The tick size for settlement.')),
            ),
            spread_tick_size: v.optional(
              v.pipe(v.number(), v.description('The tick size for spreads.')),
            ),
            ticker: v.optional(v.pipe(v.string(), v.description('The ticker for the contract.'))),
            trade_tick_size: v.optional(
              v.pipe(v.number(), v.description('The tick size for trades.')),
            ),
            trading_venue: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The trading venue (MIC) for the exchange on which this contract trades.',
                ),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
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

export const getFuturesV1Exchanges = os
  .route({
    method: 'GET',
    path: '/futures/v1/exchanges',
    tags: ['us_futures'],
    description:
      'US futures exchanges and trading venues including major derivatives exchanges (CME, CBOT, NYMEX, COMEX) and other futures market infrastructure for commodity, financial, and other derivative contract trading.',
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
                  "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
                ),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description('Numeric identifier for the futures exchange or trading venue.'),
            ),
            locale: v.pipe(
              v.string(),
              v.description('Geographic location code where the exchange operates.'),
            ),
            mic: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
                ),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
              ),
            ),
            operating_mic: v.optional(
              v.pipe(
                v.string(),
                v.description('Operating Market Identifier Code for the futures exchange.'),
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
              ),
            ),
            url: v.optional(
              v.pipe(
                v.string(),
                v.description('Official website URL of the futures exchange organization.'),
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

export const getFuturesV1MarketStatus = os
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
    v.object({
      product_code: v.optional(v.string()),
      'product_code.any_of': v.optional(v.string()),
      'product_code.gt': v.optional(v.string()),
      'product_code.gte': v.optional(v.string()),
      'product_code.lt': v.optional(v.string()),
      'product_code.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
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
          v.partial(
            v.object({
              market_event: v.pipe(
                v.string(),
                v.description('The current status of the market for the product.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the futures product.')),
              product_code: v.pipe(
                v.string(),
                v.description(
                  'The product code of the futures contracts for which you want statuses.',
                ),
              ),
              session_end_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The trading date for the current session.'),
              ),
              timestamp: v.pipe(
                v.string(),
                v.description('The timestamp for the given market event.'),
              ),
              trading_venue: v.pipe(
                v.string(),
                v.description(
                  'The trading venue (MIC) for the exchange on which the corresponding product trades.',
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

export const getFuturesV1Products = os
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
    v.object({
      name: v.optional(v.string()),
      'name.any_of': v.optional(v.string()),
      'name.gt': v.optional(v.string()),
      'name.gte': v.optional(v.string()),
      'name.lt': v.optional(v.string()),
      'name.lte': v.optional(v.string()),
      product_code: v.optional(v.string()),
      'product_code.any_of': v.optional(v.string()),
      'product_code.gt': v.optional(v.string()),
      'product_code.gte': v.optional(v.string()),
      'product_code.lt': v.optional(v.string()),
      'product_code.lte': v.optional(v.string()),
      provider_id: v.optional(v.string()),
      date: v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      trading_venue: v.optional(v.string()),
      'trading_venue.any_of': v.optional(v.string()),
      'trading_venue.gt': v.optional(v.string()),
      'trading_venue.gte': v.optional(v.string()),
      'trading_venue.lt': v.optional(v.string()),
      'trading_venue.lte': v.optional(v.string()),
      sector: v.optional(
        v.picklist([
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
      'sector.any_of': v.optional(
        v.picklist([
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
      sub_sector: v.optional(
        v.picklist([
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
      'sub_sector.any_of': v.optional(
        v.picklist([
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
      asset_class: v.optional(v.picklist(['alt_investment', 'commodity', 'financials'])),
      'asset_class.any_of': v.optional(v.picklist(['alt_investment', 'commodity', 'financials'])),
      asset_sub_class: v.optional(
        v.picklist([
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
      'asset_sub_class.any_of': v.optional(
        v.picklist([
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
      type: v.optional(v.picklist(['single', 'combo'])),
      'type.any_of': v.optional(v.picklist(['single', 'combo'])),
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
      sort: v.optional(v.optional(v.string(), 'date.asc')),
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
              asset_class: v.pipe(
                v.string(),
                v.description('The asset class to which the product belongs.'),
              ),
              asset_sub_class: v.pipe(
                v.string(),
                v.description('The asset sub-class to which the product belongs.'),
              ),
              clearing_symbol: v.pipe(
                v.string(),
                v.description(
                  "The clearing symbol assigned to this product by the exchange's clearing house.",
                ),
              ),
              clearing_venue: v.pipe(
                v.string(),
                v.description(
                  "The exchange identifier for the clearing house that clears this product's contracts.",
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
                  'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
                ),
              ),
              last_updated: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time at which this product was last updated.'),
              ),
              name: v.pipe(v.string(), v.description('The full name of the product.')),
              price_quotation: v.pipe(
                v.string(),
                v.description('The quoted price for this product.'),
              ),
              product_code: v.pipe(v.string(), v.description('The identifier for the product.')),
              provider_id: v.pipe(
                v.string(),
                v.description(
                  'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
                ),
              ),
              sector: v.pipe(v.string(), v.description('The sector to which the product belongs.')),
              settlement_currency_code: v.pipe(
                v.string(),
                v.description('The currency in which this product settles.'),
              ),
              settlement_method: v.pipe(
                v.string(),
                v.description(
                  'The method of settlement for this product (Financially Settled or Deliverable).',
                ),
              ),
              settlement_type: v.pipe(
                v.string(),
                v.description('The type of settlement for this product.'),
              ),
              strategy_type: v.pipe(
                v.string(),
                v.description(
                  'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
                ),
              ),
              sub_sector: v.pipe(
                v.string(),
                v.description('The sub-sector to which the product belongs.'),
              ),
              trade_currency_code: v.pipe(
                v.string(),
                v.description("The currency in which this product's contracts trade."),
              ),
              trading_venue: v.pipe(
                v.string(),
                v.description(
                  "The trading venue (MIC) for the exchange on which this product's contracts trade.",
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
                ),
              ),
              unit_of_measure: v.pipe(
                v.string(),
                v.description('The unit of measure for this product.'),
              ),
              unit_of_measure_qty: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The quantity of the unit of measure for this product.'),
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

export const getFuturesV1QuotesTicker = os
  .route({
    method: 'GET',
    path: '/futures/v1/quotes/{ticker}',
    tags: ['us_futures'],
    description:
      'Retrieve quote data for a specified futures contract ticker. Each record includes the best bid and offer prices, sizes, and timestamps, reflecting the prevailing quote environment at each moment. This endpoint supports detailed analysis of price dynamics and liquidity conditions to inform trading decisions and market research.\n\nUse Cases: Liquidity analysis, price discovery, trading strategy refinement, market research.',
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
      session_end_date: v.optional(v.string()),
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
            ask_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
                ),
              ),
            ),
            ask_size: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The quote size represents the number of futures contracts available at the given ask price.',
                ),
              ),
            ),
            ask_timestamp: v.optional(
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
                v.description('The time when the ask price was submitted to the exchange.'),
              ),
            ),
            bid_price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
                ),
              ),
            ),
            bid_size: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The quote size represents the number of futures contracts available at the given bid price.',
                ),
              ),
            ),
            bid_timestamp: v.optional(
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
                v.description('The time when the bid price was submitted to the exchange.'),
              ),
            ),
            channel: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The CME multicast channel this event was sourced from.'),
            ),
            report_sequence: v.pipe(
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
              v.description('The reporting sequence number.'),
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
              v.description('The unique sequence number assigned to this quote by the exchange.'),
            ),
            session_end_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
                ),
              ),
            ),
            ticker: v.pipe(
              v.string(),
              v.description(
                'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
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
              v.description(
                'The time when the quote was generated at the exchange to nanosecond precision.',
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

export const getFuturesV1Schedules = os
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
    v.object({
      product_code: v.optional(v.string()),
      'product_code.any_of': v.optional(v.string()),
      'product_code.gt': v.optional(v.string()),
      'product_code.gte': v.optional(v.string()),
      'product_code.lt': v.optional(v.string()),
      'product_code.lte': v.optional(v.string()),
      session_end_date: v.optional(v.string()),
      'session_end_date.gt': v.optional(v.string()),
      'session_end_date.gte': v.optional(v.string()),
      'session_end_date.lt': v.optional(v.string()),
      'session_end_date.lte': v.optional(v.string()),
      trading_venue: v.optional(v.string()),
      'trading_venue.any_of': v.optional(v.string()),
      'trading_venue.gt': v.optional(v.string()),
      'trading_venue.gte': v.optional(v.string()),
      'trading_venue.lt': v.optional(v.string()),
      'trading_venue.lte': v.optional(v.string()),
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'product_code.asc')),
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
              event: v.pipe(
                v.string(),
                v.description('The type of session on the given trading date.'),
              ),
              product_code: v.pipe(
                v.string(),
                v.description('The product code of the futures contract.'),
              ),
              product_name: v.pipe(
                v.string(),
                v.description('The name of the futures product to which this schedule applies.'),
              ),
              session_end_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
                ),
              ),
              timestamp: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The timestamp for the given market event.'),
              ),
              trading_venue: v.pipe(
                v.string(),
                v.description(
                  "The trading venue (MIC) for the exchange on which this schedule's product trades.",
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

export const getFuturesV1Snapshot = os
  .route({
    method: 'GET',
    path: '/futures/v1/snapshot',
    tags: ['us_futures'],
    summary: 'futures_snapshot_v1 API',
    description: 'Retrieve a snapshot of the most recent futures contract data.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      product_code: v.optional(v.string()),
      'product_code.any_of': v.optional(v.string()),
      'product_code.gt': v.optional(v.string()),
      'product_code.gte': v.optional(v.string()),
      'product_code.lt': v.optional(v.string()),
      'product_code.lte': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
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
      sort: v.optional(v.optional(v.string(), 'ticker.asc')),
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
            details: v.partial(
              v.object({
                product_code: v.string(),
                settlement_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('The day that this contract is settled.'),
                ),
                ticker: v.string(),
              }),
            ),
            last_minute: v.optional(
              v.partial(
                v.object({
                  close: v.pipe(
                    v.number(),
                    v.description('The price at the end of the minute bar.'),
                  ),
                  high: v.pipe(
                    v.number(),
                    v.description('The highest price reached in the minute bar.'),
                  ),
                  last_updated: v.pipe(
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
                      'The timestamp indicating the most recent update to the minute bar.',
                    ),
                  ),
                  low: v.pipe(
                    v.number(),
                    v.description('The lowest price reached in the minute bar.'),
                  ),
                  open: v.pipe(
                    v.number(),
                    v.description('The opening price at the start of the minute bar.'),
                  ),
                  timeframe: v.pipe(
                    v.string(),
                    v.description(
                      'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                    ),
                  ),
                  volume: v.pipe(
                    v.number(),
                    v.description('The number of contracts traded in the minute bar.'),
                  ),
                }),
              ),
            ),
            last_quote: v.optional(
              v.partial(
                v.object({
                  ask: v.pipe(
                    v.number(),
                    v.description('The lowest price a seller is willing to accept.'),
                  ),
                  ask_size: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The number of contracts available at the ask price.'),
                  ),
                  ask_timestamp: v.pipe(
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
                    v.description('The time when the best ask price was last updated.'),
                  ),
                  bid: v.pipe(
                    v.number(),
                    v.description('The highest price a buyer is willing to pay.'),
                  ),
                  bid_size: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The number of contracts available at the bid price.'),
                  ),
                  bid_timestamp: v.pipe(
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
                    v.description('The time when the best bid price was last updated.'),
                  ),
                  last_updated: v.pipe(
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
                      'The time when the quote was generated at the exchange to nanosecond precision.',
                    ),
                  ),
                  timeframe: v.pipe(
                    v.string(),
                    v.description(
                      'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                    ),
                  ),
                }),
              ),
            ),
            last_trade: v.optional(
              v.partial(
                v.object({
                  last_updated: v.pipe(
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
                      'The time when the trade was generated at the exchange to nanosecond precision.',
                    ),
                  ),
                  price: v.pipe(
                    v.number(),
                    v.description(
                      'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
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
                    v.description(
                      'The total number of contracts exchanged between buyers and sellers on a given trade.',
                    ),
                  ),
                  timeframe: v.pipe(
                    v.string(),
                    v.description(
                      'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                    ),
                  ),
                }),
              ),
            ),
            session: v.optional(
              v.partial(
                v.object({
                  change: v.pipe(
                    v.number(),
                    v.description('The change in price during this session.'),
                  ),
                  change_percent: v.pipe(
                    v.number(),
                    v.description('The percentage change in price during this session.'),
                  ),
                  close: v.pipe(v.number(), v.description('The price at the end of the session.')),
                  high: v.pipe(
                    v.number(),
                    v.description('The highest price reached in the session.'),
                  ),
                  low: v.pipe(
                    v.number(),
                    v.description('The lowest price reached in the session.'),
                  ),
                  open: v.pipe(
                    v.number(),
                    v.description('The opening price at the start of the session.'),
                  ),
                  previous_settlement: v.pipe(
                    v.number(),
                    v.description('The settlement price of the previous session.'),
                  ),
                  settlement_price: v.pipe(
                    v.number(),
                    v.description('The final settlement price at the end of the session.'),
                  ),
                  volume: v.pipe(
                    v.number(),
                    v.description('The number of contracts traded in the session.'),
                  ),
                }),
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

export const getFuturesV1TradesTicker = os
  .route({
    method: 'GET',
    path: '/futures/v1/trades/{ticker}',
    tags: ['us_futures'],
    description:
      'Retrieve comprehensive, tick-level trade data for a specified futures contract ticker over a defined time range. Each record includes the trade price, size, session start date, and precise timestamps, capturing individual trade events throughout the period. This granular data is essential for constructing aggregated bars and performing detailed analyses of intraday price movements, making it a valuable tool for backtesting, algorithmic strategy development, and market research.\n\nUse Cases: Intraday analysis, algorithmic trading, backtesting, market research.',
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
      session_end_date: v.optional(v.string()),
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
            '10',
          ),
          v.metadata({ default: 10 }),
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
            channel: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The CME multicast channel this event was sourced from.'),
            ),
            price: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                ),
              ),
            ),
            report_sequence: v.pipe(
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
              v.description('The reporting sequence number.'),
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
              v.description('The unique sequence number assigned to this trade.'),
            ),
            session_end_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
                ),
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
                v.description(
                  'The total number of contracts exchanged between buyers and sellers on a given trade.',
                ),
              ),
            ),
            ticker: v.pipe(
              v.string(),
              v.description(
                'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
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
              v.description(
                'The time when the trade was generated at the exchange to nanosecond precision.',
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
