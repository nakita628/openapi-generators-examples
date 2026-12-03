import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      ticker: z.string(),
      resolution: z.string().default('1session').exactOptional(),
      window_start: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(1000)
        .exactOptional(),
      'window_start.gte': z.string().exactOptional(),
      'window_start.gt': z.string().exactOptional(),
      'window_start.lte': z.string().exactOptional(),
      'window_start.lt': z.string().exactOptional(),
      sort: z
        .enum(['window_start.asc', 'window_start.desc'])
        .default('window_start.desc')
        .meta({ examples: ['window_start.desc'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, the URL to the next page of results.' })
        .exactOptional(),
      results: z.array(
        z.object({
          close: z.number().meta({ description: 'The last price within the timeframe.' }),
          dollar_volume: z
            .number()
            .meta({
              description:
                'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
            }),
          high: z.number().meta({ description: 'The highest price within the timeframe.' }),
          low: z.number().meta({ description: 'The lowest price within the timeframe.' }),
          open: z.number().meta({ description: 'The opening price within the timeframe.' }),
          session_end_date: z
            .string()
            .meta({
              description:
                "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
            }),
          settlement_price: z
            .number()
            .meta({
              description:
                'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
            })
            .exactOptional(),
          ticker: z.string().meta({ description: 'The ticker for the contract.' }),
          transactions: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of transactions that occurred within the timeframe.',
            }),
          volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of contracts that traded within the timeframe.' }),
          window_start: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The timestamp of the beginning of the candlestick’s aggregation window.',
            }),
        }),
      ),
      status: z.string().meta({ description: 'The status of the response.' }),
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
    z.object({
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      product_code: z.string().exactOptional(),
      'product_code.any_of': z.string().exactOptional(),
      'product_code.gt': z.string().exactOptional(),
      'product_code.gte': z.string().exactOptional(),
      'product_code.lt': z.string().exactOptional(),
      'product_code.lte': z.string().exactOptional(),
      provider_id: z.string().exactOptional(),
      provider_product_id: z.string().exactOptional(),
      ticker: z.string().exactOptional(),
      'ticker.any_of': z.string().exactOptional(),
      'ticker.gt': z.string().exactOptional(),
      'ticker.gte': z.string().exactOptional(),
      'ticker.lt': z.string().exactOptional(),
      'ticker.lte': z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
      type: z.enum(['single', 'combo']).exactOptional(),
      'type.any_of': z.enum(['single', 'combo']).exactOptional(),
      first_trade_date: z.string().exactOptional(),
      'first_trade_date.gt': z.string().exactOptional(),
      'first_trade_date.gte': z.string().exactOptional(),
      'first_trade_date.lt': z.string().exactOptional(),
      'first_trade_date.lte': z.string().exactOptional(),
      last_trade_date: z.string().exactOptional(),
      'last_trade_date.gt': z.string().exactOptional(),
      'last_trade_date.gte': z.string().exactOptional(),
      'last_trade_date.lt': z.string().exactOptional(),
      'last_trade_date.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('product_code.asc').exactOptional(),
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
            active: z
              .boolean()
              .meta({
                description:
                  'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
              }),
            date: z.iso
              .date()
              .meta({
                description:
                  'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
              }),
            days_to_maturity: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  "The number of calendar days between the 'date' and the contract's final settlement date.",
              })
              .exactOptional(),
            first_trade_date: z.iso
              .date()
              .meta({ description: 'The first day on which the contract was tradeable.' })
              .exactOptional(),
            group_code: z
              .string()
              .meta({
                description:
                  'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
              })
              .exactOptional(),
            last_trade_date: z.iso
              .date()
              .meta({ description: 'The last day on which the contract was tradeable.' })
              .exactOptional(),
            max_order_quantity: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The maximum order quantity.' })
              .exactOptional(),
            min_order_quantity: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The minimum order quantity.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of this contract.' }).exactOptional(),
            product_code: z
              .string()
              .meta({ description: "The identifier for the contract's product." })
              .exactOptional(),
            provider_id: z
              .string()
              .meta({
                description:
                  'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
              })
              .exactOptional(),
            provider_product_id: z
              .string()
              .meta({
                description:
                  'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
              })
              .exactOptional(),
            settlement_date: z.iso
              .date()
              .meta({ description: 'The date on which this contract settles.' })
              .exactOptional(),
            settlement_tick_size: z
              .number()
              .meta({ description: 'The tick size for settlement.' })
              .exactOptional(),
            spread_tick_size: z
              .number()
              .meta({ description: 'The tick size for spreads.' })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The ticker for the contract.' })
              .exactOptional(),
            trade_tick_size: z
              .number()
              .meta({ description: 'The tick size for trades.' })
              .exactOptional(),
            trading_venue: z
              .string()
              .meta({
                description:
                  'The trading venue (MIC) for the exchange on which this contract trades.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
                  "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Numeric identifier for the futures exchange or trading venue.',
              }),
            locale: z
              .string()
              .meta({ description: 'Geographic location code where the exchange operates.' }),
            mic: z
              .string()
              .meta({
                description:
                  'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
              }),
            operating_mic: z
              .string()
              .meta({ description: 'Operating Market Identifier Code for the futures exchange.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
              }),
            url: z
              .string()
              .meta({ description: 'Official website URL of the futures exchange organization.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      product_code: z.string().exactOptional(),
      'product_code.any_of': z.string().exactOptional(),
      'product_code.gt': z.string().exactOptional(),
      'product_code.gte': z.string().exactOptional(),
      'product_code.lt': z.string().exactOptional(),
      'product_code.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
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
            market_event: z
              .string()
              .meta({ description: 'The current status of the market for the product.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the futures product.' })
              .exactOptional(),
            product_code: z
              .string()
              .meta({
                description:
                  'The product code of the futures contracts for which you want statuses.',
              })
              .exactOptional(),
            session_end_date: z.iso
              .date()
              .meta({ description: 'The trading date for the current session.' })
              .exactOptional(),
            timestamp: z
              .string()
              .meta({ description: 'The timestamp for the given market event.' })
              .exactOptional(),
            trading_venue: z
              .string()
              .meta({
                description:
                  'The trading venue (MIC) for the exchange on which the corresponding product trades.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      name: z.string().exactOptional(),
      'name.any_of': z.string().exactOptional(),
      'name.gt': z.string().exactOptional(),
      'name.gte': z.string().exactOptional(),
      'name.lt': z.string().exactOptional(),
      'name.lte': z.string().exactOptional(),
      product_code: z.string().exactOptional(),
      'product_code.any_of': z.string().exactOptional(),
      'product_code.gt': z.string().exactOptional(),
      'product_code.gte': z.string().exactOptional(),
      'product_code.lt': z.string().exactOptional(),
      'product_code.lte': z.string().exactOptional(),
      provider_id: z.string().exactOptional(),
      date: z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      trading_venue: z.string().exactOptional(),
      'trading_venue.any_of': z.string().exactOptional(),
      'trading_venue.gt': z.string().exactOptional(),
      'trading_venue.gte': z.string().exactOptional(),
      'trading_venue.lt': z.string().exactOptional(),
      'trading_venue.lte': z.string().exactOptional(),
      sector: z
        .enum([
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
        ])
        .exactOptional(),
      'sector.any_of': z
        .enum([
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
        ])
        .exactOptional(),
      sub_sector: z
        .enum([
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
        ])
        .exactOptional(),
      'sub_sector.any_of': z
        .enum([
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
        ])
        .exactOptional(),
      asset_class: z.enum(['alt_investment', 'commodity', 'financials']).exactOptional(),
      'asset_class.any_of': z.enum(['alt_investment', 'commodity', 'financials']).exactOptional(),
      asset_sub_class: z
        .enum([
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
        ])
        .exactOptional(),
      'asset_sub_class.any_of': z
        .enum([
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
        ])
        .exactOptional(),
      type: z.enum(['single', 'combo']).exactOptional(),
      'type.any_of': z.enum(['single', 'combo']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('date.asc').exactOptional(),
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
              .meta({ description: 'The asset class to which the product belongs.' })
              .exactOptional(),
            asset_sub_class: z
              .string()
              .meta({ description: 'The asset sub-class to which the product belongs.' })
              .exactOptional(),
            clearing_symbol: z
              .string()
              .meta({
                description:
                  "The clearing symbol assigned to this product by the exchange's clearing house.",
              })
              .exactOptional(),
            clearing_venue: z
              .string()
              .meta({
                description:
                  "The exchange identifier for the clearing house that clears this product's contracts.",
              })
              .exactOptional(),
            date: z.iso
              .date()
              .meta({
                description:
                  'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
              })
              .exactOptional(),
            last_updated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time at which this product was last updated.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The full name of the product.' }).exactOptional(),
            price_quotation: z
              .string()
              .meta({ description: 'The quoted price for this product.' })
              .exactOptional(),
            product_code: z
              .string()
              .meta({ description: 'The identifier for the product.' })
              .exactOptional(),
            provider_id: z
              .string()
              .meta({
                description:
                  'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
              })
              .exactOptional(),
            sector: z
              .string()
              .meta({ description: 'The sector to which the product belongs.' })
              .exactOptional(),
            settlement_currency_code: z
              .string()
              .meta({ description: 'The currency in which this product settles.' })
              .exactOptional(),
            settlement_method: z
              .string()
              .meta({
                description:
                  'The method of settlement for this product (Financially Settled or Deliverable).',
              })
              .exactOptional(),
            settlement_type: z
              .string()
              .meta({ description: 'The type of settlement for this product.' })
              .exactOptional(),
            strategy_type: z
              .string()
              .meta({
                description:
                  'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
              })
              .exactOptional(),
            sub_sector: z
              .string()
              .meta({ description: 'The sub-sector to which the product belongs.' })
              .exactOptional(),
            trade_currency_code: z
              .string()
              .meta({ description: "The currency in which this product's contracts trade." })
              .exactOptional(),
            trading_venue: z
              .string()
              .meta({
                description:
                  "The trading venue (MIC) for the exchange on which this product's contracts trade.",
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
              })
              .exactOptional(),
            unit_of_measure: z
              .string()
              .meta({ description: 'The unit of measure for this product.' })
              .exactOptional(),
            unit_of_measure_qty: z
              .float32()
              .meta({ description: 'The quantity of the unit of measure for this product.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string(),
      timestamp: z.string().exactOptional(),
      'timestamp.gt': z.string().exactOptional(),
      'timestamp.gte': z.string().exactOptional(),
      'timestamp.lt': z.string().exactOptional(),
      'timestamp.lte': z.string().exactOptional(),
      session_end_date: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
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
            ask_price: z
              .number()
              .meta({
                description:
                  'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
              })
              .exactOptional(),
            ask_size: z
              .int32()
              .meta({
                description:
                  'The quote size represents the number of futures contracts available at the given ask price.',
              })
              .exactOptional(),
            ask_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The time when the ask price was submitted to the exchange.' })
              .exactOptional(),
            bid_price: z
              .number()
              .meta({
                description:
                  'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
              })
              .exactOptional(),
            bid_size: z
              .int32()
              .meta({
                description:
                  'The quote size represents the number of futures contracts available at the given bid price.',
              })
              .exactOptional(),
            bid_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The time when the bid price was submitted to the exchange.' })
              .exactOptional(),
            channel: z
              .int32()
              .meta({ description: 'The CME multicast channel this event was sourced from.' }),
            report_sequence: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The reporting sequence number.' }),
            sequence_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The unique sequence number assigned to this quote by the exchange.',
              }),
            session_end_date: z.iso
              .date()
              .meta({
                description:
                  'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
              })
              .exactOptional(),
            ticker: z
              .string()
              .meta({
                description:
                  'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
              }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The time when the quote was generated at the exchange to nanosecond precision.',
              }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      product_code: z.string().exactOptional(),
      'product_code.any_of': z.string().exactOptional(),
      'product_code.gt': z.string().exactOptional(),
      'product_code.gte': z.string().exactOptional(),
      'product_code.lt': z.string().exactOptional(),
      'product_code.lte': z.string().exactOptional(),
      session_end_date: z.string().exactOptional(),
      'session_end_date.gt': z.string().exactOptional(),
      'session_end_date.gte': z.string().exactOptional(),
      'session_end_date.lt': z.string().exactOptional(),
      'session_end_date.lte': z.string().exactOptional(),
      trading_venue: z.string().exactOptional(),
      'trading_venue.any_of': z.string().exactOptional(),
      'trading_venue.gt': z.string().exactOptional(),
      'trading_venue.gte': z.string().exactOptional(),
      'trading_venue.lt': z.string().exactOptional(),
      'trading_venue.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
      sort: z.string().default('product_code.asc').exactOptional(),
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
            event: z
              .string()
              .meta({ description: 'The type of session on the given trading date.' })
              .exactOptional(),
            product_code: z
              .string()
              .meta({ description: 'The product code of the futures contract.' })
              .exactOptional(),
            product_name: z
              .string()
              .meta({
                description: 'The name of the futures product to which this schedule applies.',
              })
              .exactOptional(),
            session_end_date: z.iso
              .date()
              .meta({
                description:
                  'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
              })
              .exactOptional(),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The timestamp for the given market event.' })
              .exactOptional(),
            trading_venue: z
              .string()
              .meta({
                description:
                  "The trading venue (MIC) for the exchange on which this schedule's product trades.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      product_code: z.string().exactOptional(),
      'product_code.any_of': z.string().exactOptional(),
      'product_code.gt': z.string().exactOptional(),
      'product_code.gte': z.string().exactOptional(),
      'product_code.lt': z.string().exactOptional(),
      'product_code.lte': z.string().exactOptional(),
      ticker: z.string().exactOptional(),
      'ticker.any_of': z.string().exactOptional(),
      'ticker.gt': z.string().exactOptional(),
      'ticker.gte': z.string().exactOptional(),
      'ticker.lt': z.string().exactOptional(),
      'ticker.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('ticker.asc').exactOptional(),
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
            details: z.object({
              product_code: z.string().exactOptional(),
              settlement_date: z.iso
                .date()
                .meta({ description: 'The day that this contract is settled.' })
                .exactOptional(),
              ticker: z.string().exactOptional(),
            }),
            last_minute: z
              .object({
                close: z
                  .number()
                  .meta({ description: 'The price at the end of the minute bar.' })
                  .exactOptional(),
                high: z
                  .number()
                  .meta({ description: 'The highest price reached in the minute bar.' })
                  .exactOptional(),
                last_updated: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The timestamp indicating the most recent update to the minute bar.',
                  })
                  .exactOptional(),
                low: z
                  .number()
                  .meta({ description: 'The lowest price reached in the minute bar.' })
                  .exactOptional(),
                open: z
                  .number()
                  .meta({ description: 'The opening price at the start of the minute bar.' })
                  .exactOptional(),
                timeframe: z
                  .string()
                  .meta({
                    description:
                      'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                  })
                  .exactOptional(),
                volume: z
                  .number()
                  .meta({ description: 'The number of contracts traded in the minute bar.' })
                  .exactOptional(),
              })
              .exactOptional(),
            last_quote: z
              .object({
                ask: z
                  .number()
                  .meta({ description: 'The lowest price a seller is willing to accept.' })
                  .exactOptional(),
                ask_size: z
                  .int32()
                  .meta({ description: 'The number of contracts available at the ask price.' })
                  .exactOptional(),
                ask_timestamp: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The time when the best ask price was last updated.' })
                  .exactOptional(),
                bid: z
                  .number()
                  .meta({ description: 'The highest price a buyer is willing to pay.' })
                  .exactOptional(),
                bid_size: z
                  .int32()
                  .meta({ description: 'The number of contracts available at the bid price.' })
                  .exactOptional(),
                bid_timestamp: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The time when the best bid price was last updated.' })
                  .exactOptional(),
                last_updated: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The time when the quote was generated at the exchange to nanosecond precision.',
                  })
                  .exactOptional(),
                timeframe: z
                  .string()
                  .meta({
                    description:
                      'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            last_trade: z
              .object({
                last_updated: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The time when the trade was generated at the exchange to nanosecond precision.',
                  })
                  .exactOptional(),
                price: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                  })
                  .exactOptional(),
                size: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The total number of contracts exchanged between buyers and sellers on a given trade.',
                  })
                  .exactOptional(),
                timeframe: z
                  .string()
                  .meta({
                    description:
                      'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            session: z
              .object({
                change: z
                  .number()
                  .meta({ description: 'The change in price during this session.' })
                  .exactOptional(),
                change_percent: z
                  .number()
                  .meta({ description: 'The percentage change in price during this session.' })
                  .exactOptional(),
                close: z
                  .number()
                  .meta({ description: 'The price at the end of the session.' })
                  .exactOptional(),
                high: z
                  .number()
                  .meta({ description: 'The highest price reached in the session.' })
                  .exactOptional(),
                low: z
                  .number()
                  .meta({ description: 'The lowest price reached in the session.' })
                  .exactOptional(),
                open: z
                  .number()
                  .meta({ description: 'The opening price at the start of the session.' })
                  .exactOptional(),
                previous_settlement: z
                  .number()
                  .meta({ description: 'The settlement price of the previous session.' })
                  .exactOptional(),
                settlement_price: z
                  .number()
                  .meta({ description: 'The final settlement price at the end of the session.' })
                  .exactOptional(),
                volume: z
                  .number()
                  .meta({ description: 'The number of contracts traded in the session.' })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z.string(),
      timestamp: z.string().exactOptional(),
      'timestamp.gt': z.string().exactOptional(),
      'timestamp.gte': z.string().exactOptional(),
      'timestamp.lt': z.string().exactOptional(),
      'timestamp.lte': z.string().exactOptional(),
      session_end_date: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(10)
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
            channel: z
              .int32()
              .meta({ description: 'The CME multicast channel this event was sourced from.' }),
            price: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
              })
              .exactOptional(),
            report_sequence: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The reporting sequence number.' }),
            sequence_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The unique sequence number assigned to this trade.' }),
            session_end_date: z.iso
              .date()
              .meta({
                description:
                  'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
              })
              .exactOptional(),
            size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The total number of contracts exchanged between buyers and sellers on a given trade.',
              })
              .exactOptional(),
            ticker: z
              .string()
              .meta({
                description:
                  'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
              }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The time when the trade was generated at the exchange to nanosecond precision.',
              }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
