import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV3QuotesFxTicker = os
  .route({
    method: 'GET',
    path: '/v3/quotes/{fxTicker}',
    tags: ['fx:quotes'],
    summary: 'Quotes (BBO)',
    description: 'Get BBO quotes for a ticker symbol in a given time range.',
    successDescription: 'A list of quotes.',
  })
  .input(
    v.object({
      fxTicker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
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
          v.metadata({ examples: [10], default: 1000 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.optional(
        v.pipe(v.string(), v.description('A request id assigned by the server.')),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              ask_exchange: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The ask exchange ID')),
              ),
              ask_price: v.optional(v.pipe(v.number(), v.description('The ask price.'))),
              bid_exchange: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The bid exchange ID')),
              ),
              bid_price: v.optional(v.pipe(v.number(), v.description('The bid price.'))),
              participant_timestamp: v.pipe(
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
                  'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
                ),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3QuotesOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v3/quotes/{optionsTicker}',
    tags: ['options:quotes'],
    summary: 'Quotes',
    description: 'Get quotes for an options ticker symbol in a given time range.',
    successDescription: 'A list of quotes.',
  })
  .input(
    v.object({
      optionsTicker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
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
          v.metadata({ examples: [10], default: 1000 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.optional(
        v.pipe(v.string(), v.description('A request id assigned by the server.')),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              ask_exchange: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The ask exchange ID')),
              ),
              ask_price: v.optional(v.pipe(v.number(), v.description('The ask price.'))),
              ask_size: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
                  ),
                ),
              ),
              bid_exchange: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The bid exchange ID')),
              ),
              bid_price: v.optional(v.pipe(v.number(), v.description('The bid price.'))),
              bid_size: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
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
                  'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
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
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                ),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3QuotesStockTicker = os
  .route({
    method: 'GET',
    path: '/v3/quotes/{stockTicker}',
    tags: ['stocks:quotes'],
    summary: 'Quotes (NBBO)',
    description: 'Get NBBO quotes for a ticker symbol in a given time range.',
    successDescription: 'A list of quotes.',
  })
  .input(
    v.object({
      stockTicker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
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
          v.metadata({ examples: [10], default: 1000 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.optional(
        v.pipe(v.string(), v.description('A request id assigned by the server.')),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              ask_exchange: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The ask exchange ID')),
              ),
              ask_price: v.optional(v.pipe(v.number(), v.description('The ask price.'))),
              ask_size: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                  ),
                ),
              ),
              bid_exchange: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The bid exchange ID')),
              ),
              bid_price: v.optional(v.pipe(v.number(), v.description('The bid price.'))),
              bid_size: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                  ),
                ),
              ),
              conditions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The condition code.'),
                    ),
                  ),
                  v.description(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ),
              ),
              indicators: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The indicator code.'),
                    ),
                  ),
                  v.description(
                    'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
                  ),
                ),
              ),
              participant_timestamp: v.pipe(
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
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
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
                  'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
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
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                ),
              ),
              tape: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                  ),
                ),
              ),
              trf_timestamp: v.optional(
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
                    'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
                  ),
                ),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceConditions = os
  .route({
    method: 'GET',
    path: '/v3/reference/conditions',
    tags: ['reference:conditions'],
    summary: 'Conditions',
    description: 'List all conditions that Massive uses.',
  })
  .input(
    v.object({
      asset_class: v.optional(
        v.pipe(
          v.picklist(['stocks', 'options', 'crypto', 'fx']),
          v.description('An identifier for a group of similar financial instruments.'),
          v.metadata({ examples: ['stocks'] }),
        ),
      ),
      data_type: v.optional(
        v.pipe(
          v.picklist(['trade', 'bbo', 'nbbo']),
          v.description('The type of financial data represented by a data model.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('An identifier used by Massive for this condition. Unique per data type.'),
        ),
      ),
      sip: v.optional(
        v.pipe(v.picklist(['CTA', 'UTP', 'OPRA']), v.description('One of the SIPs.')),
      ),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy']),
            'asset_class',
          ),
          v.metadata({ examples: ['asset_class'] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
          v.metadata({ examples: [1] }),
        ),
        next_url: v.optional(
          v.pipe(
            v.string(),
            v.description('If present, this value can be used to fetch the next page of data.'),
          ),
        ),
        request_id: v.pipe(
          v.string(),
          v.description('A request ID assigned by the server.'),
          v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
        ),
        results: v.pipe(
          v.array(
            v.pipe(
              v.object({
                abbreviation: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('A commonly-used abbreviation for this condition.'),
                  ),
                ),
                asset_class: v.pipe(
                  v.picklist(['stocks', 'options', 'crypto', 'fx']),
                  v.description('An identifier for a group of similar financial instruments.'),
                  v.metadata({ examples: ['stocks'] }),
                ),
                data_types: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['trade', 'bbo', 'nbbo']),
                      v.description('The type of financial data represented by a data model.'),
                    ),
                  ),
                  v.description('Data types that this condition applies to.'),
                ),
                description: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('A short description of the semantics of this condition.'),
                  ),
                ),
                exchange: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                    ),
                  ),
                ),
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'An identifier used by Massive for this condition. Unique per data type.',
                  ),
                ),
                legacy: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of this condition.'),
                  v.metadata({ examples: ['Acquisition'] }),
                ),
                sip_mapping: v.pipe(
                  v.partial(
                    v.object({
                      CTA: v.pipe(
                        v.string(),
                        v.description(
                          'Condition code from the Consolidated Tape Association (CTA).',
                        ),
                      ),
                      OPRA: v.pipe(
                        v.string(),
                        v.description(
                          'Condition code from the Options Price Reporting Authority (OPRA).',
                        ),
                      ),
                      UTP: v.pipe(v.string(), v.description('Condition code from UTP Plan (UTP).')),
                    }),
                  ),
                  v.description(
                    'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                  ),
                ),
                type: v.pipe(
                  v.picklist([
                    'sale_condition',
                    'quote_condition',
                    'sip_generated_flag',
                    'financial_status_indicator',
                    'short_sale_restriction_indicator',
                    'settlement_condition',
                    'market_condition',
                    'trade_thru_exempt',
                  ]),
                  v.description('An identifier for a collection of related conditions.'),
                ),
                update_rules: v.optional(
                  v.pipe(
                    v.object({
                      consolidated: v.pipe(
                        v.object({
                          updates_high_low: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not trades with this condition update the high/low.',
                            ),
                          ),
                          updates_open_close: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not trades with this condition update the open/close.',
                            ),
                          ),
                          updates_volume: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not trades with this condition update the volume.',
                            ),
                          ),
                        }),
                        v.description(
                          'Describes aggregation rules on a consolidated (all exchanges) basis.',
                        ),
                      ),
                      market_center: v.pipe(
                        v.object({
                          updates_high_low: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not trades with this condition update the high/low.',
                            ),
                          ),
                          updates_open_close: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not trades with this condition update the open/close.',
                            ),
                          ),
                          updates_volume: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not trades with this condition update the volume.',
                            ),
                          ),
                        }),
                        v.description('Describes aggregation rules on a per-market-center basis.'),
                      ),
                    }),
                    v.description('A list of aggregation rules.'),
                  ),
                ),
              }),
              v.description(
                'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
              ),
            ),
          ),
          v.description('An array of conditions that match your query.'),
        ),
        status: v.pipe(
          v.string(),
          v.description("The status of this request's response."),
          v.metadata({ examples: ['OK'] }),
        ),
      }),
      v.metadata({
        examples: [
          {
            count: 1,
            request_id: '31d59dda-80e5-4721-8496-d0d32a654afe',
            results: [
              {
                asset_class: 'stocks',
                data_types: ['trade'],
                id: 2,
                name: 'Average Price Trade',
                sip_mapping: { CTA: 'B', UTP: 'W' },
                type: 'condition',
                update_rules: {
                  consolidated: {
                    updates_high_low: false,
                    updates_open_close: false,
                    updates_volume: true,
                  },
                  market_center: {
                    updates_high_low: false,
                    updates_open_close: false,
                    updates_volume: true,
                  },
                },
              },
            ],
            status: 'OK',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceDividends = os
  .route({
    method: 'GET',
    path: '/v3/reference/dividends',
    tags: ['reference:dividends'],
    summary: 'Dividends v3',
    description:
      'Get a list of historical cash dividends, including the ticker symbol,\ndeclaration date, ex-dividend date, record date, pay date, frequency,\nand amount.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      ex_dividend_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      declaration_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      pay_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 12, 24, 52] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(12),
            v.literal(24),
            v.literal(52),
          ]),
        ),
      ),
      cash_amount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      dividend_type: v.optional(
        v.pipe(
          v.picklist(['CD', 'SC', 'LT', 'ST']),
          v.description(
            'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
          ),
        ),
      ),
      'ticker.gte': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ex_dividend_date.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'ex_dividend_date.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'ex_dividend_date.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'ex_dividend_date.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'record_date.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'record_date.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'record_date.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'record_date.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'declaration_date.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'declaration_date.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'declaration_date.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'declaration_date.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'pay_date.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'pay_date.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'pay_date.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'pay_date.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'cash_amount.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash_amount.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash_amount.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash_amount.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
              'ex_dividend_date',
              'pay_date',
              'declaration_date',
              'record_date',
              'cash_amount',
              'ticker',
            ]),
            'ex_dividend_date',
          ),
          v.metadata({ examples: ['ex_dividend_date'] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        next_url: v.optional(
          v.pipe(
            v.string(),
            v.description('If present, this value can be used to fetch the next page of data.'),
          ),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        results: v.optional(
          v.pipe(
            v.array(
              v.object({
                cash_amount: v.pipe(
                  v.number(),
                  v.description('The cash amount of the dividend per share owned.'),
                ),
                currency: v.optional(
                  v.pipe(v.string(), v.description('The currency in which the dividend is paid.')),
                ),
                declaration_date: v.optional(
                  v.pipe(v.string(), v.description('The date that the dividend was announced.')),
                ),
                dividend_type: v.pipe(
                  v.picklist(['CD', 'SC', 'LT', 'ST']),
                  v.description(
                    'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
                  ),
                ),
                ex_dividend_date: v.pipe(
                  v.string(),
                  v.description(
                    'The date that the stock first trades without the dividend, determined by the exchange.',
                  ),
                ),
                frequency: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
                  ),
                ),
                id: v.pipe(v.string(), v.description('The unique identifier of the dividend.')),
                pay_date: v.optional(
                  v.pipe(v.string(), v.description('The date that the dividend is paid out.')),
                ),
                record_date: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The date that the stock must be held to receive the dividend, set by the company.',
                    ),
                  ),
                ),
                ticker: v.pipe(v.string(), v.description('The ticker symbol of the dividend.')),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        ),
        status: v.optional(
          v.pipe(v.string(), v.description("The status of this request's response.")),
        ),
      }),
      v.description('A list of dividends.'),
      v.metadata({
        examples: [
          {
            next_url:
              'https://api.polygon.io/v3/reference/dividends/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
            request_id: '6a7e466379af0a71039d60cc78e72282',
            results: [
              {
                cash_amount: 0.22,
                declaration_date: '2021-10-28',
                dividend_type: 'CD',
                ex_dividend_date: '2021-11-05',
                frequency: 4,
                id: 'E8e3c4f794613e9205e2f178a36c53fcc57cdabb55e1988c87b33f9e52e221444',
                pay_date: '2021-11-11',
                record_date: '2021-11-08',
                ticker: 'AAPL',
              },
              {
                cash_amount: 0.22,
                declaration_date: '2021-07-27',
                dividend_type: 'CD',
                ex_dividend_date: '2021-08-06',
                frequency: 4,
                id: 'E6436c5475706773f03490acf0b63fdb90b2c72bfeed329a6eb4afc080acd80ae',
                pay_date: '2021-08-12',
                record_date: '2021-08-09',
                ticker: 'AAPL',
              },
            ],
            status: 'OK',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceExchanges = os
  .route({
    method: 'GET',
    path: '/v3/reference/exchanges',
    tags: ['reference:exchanges'],
    summary: 'Exchanges',
    description: 'List all exchanges that Massive knows about.',
  })
  .input(
    v.object({
      asset_class: v.optional(
        v.pipe(
          v.picklist(['stocks', 'options', 'crypto', 'fx', 'futures']),
          v.description('An identifier for a group of similar financial instruments.'),
          v.metadata({ examples: ['stocks'] }),
        ),
      ),
      locale: v.optional(
        v.pipe(
          v.picklist(['us', 'global']),
          v.description('An identifier for a geographical location.'),
          v.metadata({ examples: ['us'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      request_id: v.pipe(
        v.string(),
        v.description('A request ID assigned by the server.'),
        v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                acronym: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('A commonly used abbreviation for this exchange.'),
                    v.metadata({ examples: ['AMEX'] }),
                  ),
                ),
                asset_class: v.pipe(
                  v.picklist(['stocks', 'options', 'crypto', 'fx', 'futures']),
                  v.description('An identifier for a group of similar financial instruments.'),
                  v.metadata({ examples: ['stocks'] }),
                ),
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('A unique identifier used by Massive for this exchange.'),
                  v.metadata({ examples: [1] }),
                ),
                locale: v.pipe(
                  v.picklist(['us', 'global']),
                  v.description('An identifier for a geographical location.'),
                  v.metadata({ examples: ['us'] }),
                ),
                mic: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The Market Identifier Code of this exchange (see ISO 10383).'),
                    v.metadata({ examples: ['XASE'] }),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of this exchange.'),
                  v.metadata({ examples: ['NYSE American, LLC'] }),
                ),
                operating_mic: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The MIC of the entity that operates this exchange.'),
                    v.metadata({ examples: ['XNYS'] }),
                  ),
                ),
                participant_id: v.optional(
                  v.pipe(
                    v.string(),
                    v.description("The ID used by SIP's to represent this exchange."),
                    v.metadata({ examples: ['A'] }),
                  ),
                ),
                type: v.pipe(
                  v.picklist(['exchange', 'TRF', 'SIP']),
                  v.description('Represents the type of exchange.'),
                  v.metadata({ examples: ['exchange'] }),
                ),
                url: v.optional(
                  v.pipe(
                    v.string(),
                    v.description("A link to this exchange's website, if one exists."),
                    v.metadata({ examples: ['https://www.nyse.com/markets/nyse-american'] }),
                  ),
                ),
              }),
              v.description('An entity that reports trades.'),
            ),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description("The status of this request's response."),
        v.metadata({ examples: ['OK'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceOptionsContracts = os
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
    v.object({
      underlying_ticker: v.optional(v.string()),
      ticker: v.optional(v.string()),
      contract_type: v.optional(v.picklist(['call', 'put'])),
      expiration_date: v.optional(v.string()),
      as_of: v.optional(v.string()),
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
      expired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'underlying_ticker.gte': v.optional(v.string()),
      'underlying_ticker.gt': v.optional(v.string()),
      'underlying_ticker.lte': v.optional(v.string()),
      'underlying_ticker.lt': v.optional(v.string()),
      'expiration_date.gte': v.optional(v.string()),
      'expiration_date.gt': v.optional(v.string()),
      'expiration_date.lte': v.optional(v.string()),
      'expiration_date.lt': v.optional(v.string()),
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
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price']),
            'ticker',
          ),
          v.metadata({ examples: ['ticker'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        next_url: v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        results: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  additional_underlyings: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          amount: v.pipe(
                            v.number(),
                            v.description(
                              'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                            ),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'The type of the additional underlying asset, either equity or currency.',
                            ),
                          ),
                          underlying: v.pipe(
                            v.string(),
                            v.description('The name of the additional underlying asset.'),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                    ),
                  ),
                  cfi: v.pipe(
                    v.string(),
                    v.description(
                      'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                    ),
                  ),
                  company_ticker: v.pipe(
                    v.string(),
                    v.description(
                      'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                    ),
                  ),
                  contract_type: v.pipe(
                    v.string(),
                    v.description(
                      'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                    ),
                  ),
                  correction: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The correction number for this option contract.'),
                  ),
                  exercise_style: v.pipe(
                    v.picklist(['american', 'european', 'bermudan']),
                    v.description(
                      'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                    ),
                  ),
                  expiration_date: v.pipe(
                    v.string(),
                    v.description("The contract's expiration date in YYYY-MM-DD format."),
                  ),
                  metric: v.pipe(
                    v.string(),
                    v.description(
                      'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                    ),
                  ),
                  primary_exchange: v.pipe(
                    v.string(),
                    v.description(
                      'The MIC code of the primary exchange that this contract is listed on.',
                    ),
                  ),
                  report_time: v.pipe(
                    v.picklist(['AM', 'PM']),
                    v.description(
                      'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                    ),
                  ),
                  reporting_period: v.pipe(
                    v.string(),
                    v.description(
                      'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                    ),
                  ),
                  scale: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                    ),
                  ),
                  shares_per_contract: v.pipe(
                    v.number(),
                    v.description('The number of shares per contract for this contract.'),
                  ),
                  strike_price: v.pipe(
                    v.number(),
                    v.description('The strike price of the option contract.'),
                  ),
                  ticker: v.pipe(v.string(), v.description('The ticker for the option contract.')),
                  type: v.pipe(
                    v.picklist(['standard', 'binary']),
                    v.description(
                      'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                    ),
                  ),
                  underlying_ticker: v.pipe(
                    v.string(),
                    v.description('The underlying ticker that the option contract relates to.'),
                  ),
                  underlying_type: v.pipe(
                    v.picklist(['kpi', 'equity']),
                    v.description(
                      'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                    ),
                  ),
                }),
              ),
              v.description('Contains the requested data for the specified options contract.'),
            ),
          ),
          v.description('An array of results containing the requested data.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceOptionsContractsOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v3/reference/options/contracts/{options_ticker}',
    tags: ['reference:options:contract'],
    summary: 'Options Contract',
    description: 'Get an options contract',
    successDescription: 'A specific options contract',
  })
  .input(v.object({ options_ticker: v.string(), as_of: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        results: v.pipe(
          v.partial(
            v.object({
              additional_underlyings: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.number(),
                        v.description(
                          'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type of the additional underlying asset, either equity or currency.',
                        ),
                      ),
                      underlying: v.pipe(
                        v.string(),
                        v.description('The name of the additional underlying asset.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                ),
              ),
              cfi: v.pipe(
                v.string(),
                v.description(
                  'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                ),
              ),
              company_ticker: v.pipe(
                v.string(),
                v.description(
                  'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                ),
              ),
              contract_type: v.pipe(
                v.string(),
                v.description(
                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                ),
              ),
              correction: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The correction number for this option contract.'),
              ),
              exercise_style: v.pipe(
                v.picklist(['american', 'european', 'bermudan']),
                v.description(
                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                ),
              ),
              expiration_date: v.pipe(
                v.string(),
                v.description("The contract's expiration date in YYYY-MM-DD format."),
              ),
              metric: v.pipe(
                v.string(),
                v.description(
                  'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                ),
              ),
              primary_exchange: v.pipe(
                v.string(),
                v.description(
                  'The MIC code of the primary exchange that this contract is listed on.',
                ),
              ),
              report_time: v.pipe(
                v.picklist(['AM', 'PM']),
                v.description(
                  'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                ),
              ),
              reporting_period: v.pipe(
                v.string(),
                v.description(
                  'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                ),
              ),
              scale: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                ),
              ),
              shares_per_contract: v.pipe(
                v.number(),
                v.description('The number of shares per contract for this contract.'),
              ),
              strike_price: v.pipe(
                v.number(),
                v.description('The strike price of the option contract.'),
              ),
              ticker: v.pipe(v.string(), v.description('The ticker for the option contract.')),
              type: v.pipe(
                v.picklist(['standard', 'binary']),
                v.description(
                  'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                ),
              ),
              underlying_ticker: v.pipe(
                v.string(),
                v.description('The underlying ticker that the option contract relates to.'),
              ),
              underlying_type: v.pipe(
                v.picklist(['kpi', 'equity']),
                v.description(
                  'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                ),
              ),
            }),
          ),
          v.description('Contains the requested data for the specified options contract.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceSplits = os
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
    v.object({
      ticker: v.optional(v.string()),
      execution_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      reverse_split: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
      'ticker.gte': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'execution_date.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'execution_date.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'execution_date.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'execution_date.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['execution_date', 'ticker']), 'execution_date'),
          v.metadata({ examples: ['execution_date'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        next_url: v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        results: v.pipe(
          v.array(
            v.object({
              execution_date: v.pipe(
                v.string(),
                v.description(
                  'The execution date of the stock split. On this date the stock split was applied.',
                ),
              ),
              id: v.pipe(v.string(), v.description('The unique identifier for this stock split.')),
              split_from: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
                ),
              ),
              split_to: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
                ),
              ),
              ticker: v.pipe(v.string(), v.description('The ticker symbol of the stock split.')),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceTickers = os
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
    v.object({
      ticker: v.optional(v.string()),
      type: v.optional(
        v.picklist([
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
        ]),
      ),
      market: v.optional(v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices'])),
      exchange: v.optional(v.string()),
      cusip: v.optional(v.string()),
      cik: v.optional(v.string()),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'ticker.gte': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
          v.metadata({ examples: [100], default: 100 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
              'ticker',
              'name',
              'market',
              'locale',
              'primary_exchange',
              'type',
              'currency_symbol',
              'currency_name',
              'base_currency_symbol',
              'base_currency_name',
              'cik',
              'composite_figi',
              'share_class_figi',
              'last_updated_utc',
              'delisted_utc',
            ]),
            'ticker',
          ),
          v.metadata({ examples: ['ticker'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        next_url: v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        results: v.pipe(
          v.array(
            v.object({
              active: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the asset is actively traded. False means the asset has been delisted.',
                  ),
                ),
              ),
              base_currency_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of the currency that this asset is priced against.'),
                ),
              ),
              base_currency_symbol: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The ISO 4217 code of the currency that this asset is priced against.',
                  ),
                ),
              ),
              cik: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                  ),
                ),
              ),
              composite_figi: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                  ),
                ),
              ),
              currency_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of the currency that this asset is traded with.'),
                ),
              ),
              currency_symbol: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The ISO 4217 code of the currency that this asset is traded with.',
                  ),
                ),
              ),
              delisted_utc: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The last date that the asset was traded.'),
                ),
              ),
              last_updated_utc: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The information is accurate up to this time.'),
                ),
              ),
              locale: v.pipe(
                v.picklist(['us', 'global']),
                v.description('The locale of the asset.'),
              ),
              market: v.pipe(
                v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices']),
                v.description('The market type of the asset.'),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                ),
              ),
              primary_exchange: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The ISO code of the primary listing exchange for this asset.'),
                ),
              ),
              share_class_figi: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                  ),
                ),
              ),
              ticker: v.pipe(
                v.string(),
                v.description('The exchange symbol that this item is traded under.'),
              ),
              type: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
          ),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceTickersTypes = os
  .route({
    method: 'GET',
    path: '/v3/reference/tickers/types',
    tags: ['reference:tickers:types'],
    summary: 'Ticker Types',
    description: 'List all ticker types that Massive has.',
  })
  .input(
    v.object({
      asset_class: v.optional(
        v.pipe(
          v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices']),
          v.description('An identifier for a group of similar financial instruments.'),
          v.metadata({ examples: ['stocks'] }),
        ),
      ),
      locale: v.optional(
        v.pipe(
          v.picklist(['us', 'global']),
          v.description('An identifier for a geographical location.'),
          v.metadata({ examples: ['us'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      request_id: v.pipe(
        v.string(),
        v.description('A request ID assigned by the server.'),
        v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                asset_class: v.pipe(
                  v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices']),
                  v.description('An identifier for a group of similar financial instruments.'),
                  v.metadata({ examples: ['stocks'] }),
                ),
                code: v.pipe(
                  v.string(),
                  v.description('A code used by Massive to refer to this ticker type.'),
                  v.metadata({ examples: ['CS'] }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('A short description of this ticker type.'),
                  v.metadata({ examples: ['Common Stock'] }),
                ),
                locale: v.pipe(
                  v.picklist(['us', 'global']),
                  v.description('An identifier for a geographical location.'),
                  v.metadata({ examples: ['us'] }),
                ),
              }),
              v.description('Describes the type of financial instrument represented by a ticker.'),
            ),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description("The status of this request's response."),
        v.metadata({ examples: ['OK'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ReferenceTickersTicker = os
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
    v.object({
      ticker: v.string(),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        results: v.pipe(
          v.object({
            active: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the asset is actively traded. False means the asset has been delisted.',
              ),
            ),
            address: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    address1: v.pipe(
                      v.string(),
                      v.description("The first line of the company's headquarters address."),
                    ),
                    address2: v.pipe(
                      v.string(),
                      v.description(
                        "The second line of the company's headquarters address, if applicable.",
                      ),
                    ),
                    city: v.pipe(
                      v.string(),
                      v.description("The city of the company's headquarters address."),
                    ),
                    postal_code: v.pipe(
                      v.string(),
                      v.description("The postal code of the company's headquarters address."),
                    ),
                    state: v.pipe(
                      v.string(),
                      v.description("The state of the company's headquarters address."),
                    ),
                  }),
                ),
                v.description('Company headquarters address details.'),
              ),
            ),
            branding: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    icon_url: v.pipe(
                      v.string(),
                      v.description(
                        "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
                      ),
                    ),
                    logo_url: v.pipe(
                      v.string(),
                      v.description(
                        'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
                      ),
                    ),
                  }),
                ),
                v.description('Provides URLs aiding in visual identification.'),
              ),
            ),
            cik: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                ),
              ),
            ),
            composite_figi: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                ),
              ),
            ),
            currency_name: v.pipe(
              v.string(),
              v.description('The name of the currency that this asset is traded with.'),
            ),
            delisted_utc: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The last date that the asset was traded.'),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description('A description of the company and what they do/offer.'),
              ),
            ),
            homepage_url: v.optional(
              v.pipe(v.string(), v.description("The URL of the company's website homepage.")),
            ),
            list_date: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
                ),
              ),
            ),
            locale: v.pipe(v.picklist(['us', 'global']), v.description('The locale of the asset.')),
            market: v.pipe(
              v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices']),
              v.description('The market type of the asset.'),
            ),
            market_cap: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The most recent close price of the ticker multiplied by weighted outstanding shares.',
                ),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
              ),
            ),
            phone_number: v.optional(
              v.pipe(
                v.string(),
                v.description('The phone number for the company behind this ticker.'),
              ),
            ),
            primary_exchange: v.optional(
              v.pipe(
                v.string(),
                v.description('The ISO code of the primary listing exchange for this asset.'),
              ),
            ),
            round_lot: v.optional(
              v.pipe(v.number(), v.description('Round lot size of this security.')),
            ),
            share_class_figi: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                ),
              ),
            ),
            share_class_shares_outstanding: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The recorded number of outstanding shares for this particular share class.',
                ),
              ),
            ),
            sic_code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
                ),
              ),
            ),
            sic_description: v.optional(
              v.pipe(v.string(), v.description("A description of this ticker's SIC code.")),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The exchange symbol that this item is traded under.'),
            ),
            ticker_root: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The root of a specified ticker. For example, the root of BRK.A is BRK.',
                ),
              ),
            ),
            ticker_suffix: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
                ),
              ),
            ),
            total_employees: v.optional(
              v.pipe(
                v.number(),
                v.description('The approximate number of employees for the company.'),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                ),
              ),
            ),
            weighted_shares_outstanding: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
                ),
              ),
            ),
          }),
          v.description('Ticker with details.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Snapshot = os
  .route({
    method: 'GET',
    path: '/v3/snapshot',
    summary: 'Universal Snapshot',
    description: 'Get snapshots for assets of all types',
    successDescription: 'Snapshots for the ticker list',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      type: v.optional(v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices'])),
      'ticker.gte': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('ticker'), 'ticker'), v.metadata({ examples: ['ticker'] })),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              break_even_price: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                  ),
                ),
              ),
              details: v.optional(
                v.pipe(
                  v.object({
                    contract_type: v.pipe(
                      v.picklist(['put', 'call', 'other']),
                      v.description(
                        'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                      ),
                    ),
                    exercise_style: v.pipe(
                      v.picklist(['american', 'european', 'bermudan']),
                      v.description(
                        'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                      ),
                    ),
                    expiration_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The contract's expiration date in YYYY-MM-DD format."),
                    ),
                    shares_per_contract: v.pipe(
                      v.number(),
                      v.description('The number of shares per contract for this contract.'),
                    ),
                    strike_price: v.pipe(
                      v.number(),
                      v.description('The strike price of the option contract.'),
                    ),
                  }),
                  v.description('The details for this contract.'),
                ),
              ),
              error: v.optional(
                v.pipe(v.string(), v.description('The error while looking for this ticker.')),
              ),
              fmv: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  ),
                ),
              ),
              fmv_last_updated: v.optional(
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
                    'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                  ),
                ),
              ),
              greeks: v.optional(
                v.pipe(
                  v.object({
                    delta: v.pipe(
                      v.number(),
                      v.description(
                        "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                      ),
                    ),
                    gamma: v.pipe(
                      v.number(),
                      v.description(
                        'The change in delta per $0.01 change in the price of the underlying asset.',
                      ),
                    ),
                    theta: v.pipe(
                      v.number(),
                      v.description("The change in the option's price per day."),
                    ),
                    vega: v.pipe(
                      v.number(),
                      v.description(
                        "The change in the option's price per 1% increment in volatility.",
                      ),
                    ),
                  }),
                  v.description(
                    'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                  ),
                ),
              ),
              implied_volatility: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                  ),
                ),
              ),
              last_minute: v.optional(
                v.pipe(
                  v.object({
                    close: v.pipe(
                      v.number(),
                      v.description('The closing value for the minute aggreate.'),
                    ),
                    decimal_volume: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                        ),
                      ),
                    ),
                    high: v.pipe(
                      v.number(),
                      v.description('The highest value for the minute aggregate.'),
                    ),
                    low: v.pipe(
                      v.number(),
                      v.description('The lowest value for the minute aggregate.'),
                    ),
                    open: v.pipe(
                      v.number(),
                      v.description('The open value for the minute aggregate.'),
                    ),
                    transactions: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        'The number of transactions that took place within the minute aggregate.',
                      ),
                    ),
                    volume: v.pipe(
                      v.number(),
                      v.description('The trading volume for the minute aggregate.'),
                    ),
                    vwap: v.pipe(
                      v.number(),
                      v.description(
                        'The trading volume weighted average price for the minute aggregate.',
                      ),
                    ),
                  }),
                  v.description('The most recent minute aggregate for this stock.'),
                ),
              ),
              last_quote: v.optional(
                v.pipe(
                  v.object({
                    ask: v.pipe(v.number(), v.description('The ask price.')),
                    ask_exchange: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    ),
                    ask_size: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
                        ),
                      ),
                    ),
                    bid: v.pipe(v.number(), v.description('The bid price.')),
                    bid_exchange: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    ),
                    bid_size: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
                        ),
                      ),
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
                        'The nanosecond timestamp of when this information was updated.',
                      ),
                    ),
                    midpoint: v.optional(
                      v.pipe(v.number(), v.description('The average of the bid and ask price.')),
                    ),
                    timeframe: v.pipe(
                      v.picklist(['DELAYED', 'REAL-TIME']),
                      v.description('The time relevance of the data.'),
                    ),
                  }),
                  v.description(
                    'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                  ),
                ),
              ),
              last_trade: v.optional(
                v.pipe(
                  v.object({
                    conditions: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description('The condition code.'),
                          ),
                        ),
                        v.description(
                          'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                        ),
                      ),
                    ),
                    decimal_size: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                        ),
                      ),
                    ),
                    exchange: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
                        ),
                      ),
                    ),
                    last_updated: v.optional(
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
                          'The nanosecond timestamp of when this information was updated.',
                        ),
                      ),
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
                          'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                        ),
                      ),
                    ),
                    price: v.pipe(
                      v.number(),
                      v.description(
                        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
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
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The size of a trade (also known as volume).'),
                    ),
                    timeframe: v.optional(
                      v.pipe(
                        v.picklist(['DELAYED', 'REAL-TIME']),
                        v.description('The time relevance of the data.'),
                      ),
                    ),
                  }),
                  v.description(
                    'The most recent quote for this contract. This is only returned if your current plan includes trades.',
                  ),
                ),
              ),
              last_updated: v.optional(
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
                  v.description('The nanosecond timestamp of when this information was updated.'),
                ),
              ),
              market_status: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
                  ),
                ),
              ),
              message: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The error message while looking for this ticker.'),
                ),
              ),
              name: v.optional(v.pipe(v.string(), v.description('The name of this contract.'))),
              open_interest: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The quantity of this contract held at the end of the last trading day.',
                  ),
                ),
              ),
              session: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      change: v.pipe(
                        v.number(),
                        v.description(
                          'The value of the price change for the asset from the previous trading day.',
                        ),
                      ),
                      change_percent: v.pipe(
                        v.number(),
                        v.description(
                          'The percent of the price change for the asset from the previous trading day.',
                        ),
                      ),
                      close: v.pipe(
                        v.number(),
                        v.description('The closing price of the asset for the day.'),
                      ),
                      decimal_volume: v.pipe(
                        v.string(),
                        v.description(
                          'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
                        ),
                      ),
                      early_trading_change: v.pipe(
                        v.number(),
                        v.description(
                          "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
                        ),
                      ),
                      early_trading_change_percent: v.pipe(
                        v.number(),
                        v.description(
                          "Today's early trading change as a percentage of `previous_close`.",
                        ),
                      ),
                      high: v.pipe(
                        v.number(),
                        v.description('The highest price of the asset for the day.'),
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
                          "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                        ),
                      ),
                      late_trading_change: v.pipe(
                        v.number(),
                        v.description(
                          "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
                        ),
                      ),
                      late_trading_change_percent: v.pipe(
                        v.number(),
                        v.description(
                          "Today's late trading change as a percentage of today's `close`.",
                        ),
                      ),
                      low: v.pipe(
                        v.number(),
                        v.description('The lowest price of the asset for the day.'),
                      ),
                      open: v.pipe(
                        v.number(),
                        v.description('The open price of the asset for the day.'),
                      ),
                      overnight_trading_change: v.pipe(
                        v.number(),
                        v.description(
                          "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
                        ),
                      ),
                      overnight_trading_change_percent: v.pipe(
                        v.number(),
                        v.description(
                          "Today's overnight trading change as a percentage of `previous_close`.",
                        ),
                      ),
                      previous_close: v.pipe(
                        v.number(),
                        v.description(
                          "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
                        ),
                      ),
                      price: v.pipe(
                        v.number(),
                        v.description(
                          'The price of the most recent trade or bid price for this asset.',
                        ),
                      ),
                      regular_trading_change: v.pipe(
                        v.number(),
                        v.description(
                          "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
                        ),
                      ),
                      regular_trading_change_percent: v.pipe(
                        v.number(),
                        v.description(
                          "Today's regular trading change as a percentage of `previous_close`.",
                        ),
                      ),
                      volume: v.pipe(
                        v.number(),
                        v.description(
                          'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
                        ),
                      ),
                      vwap: v.pipe(
                        v.number(),
                        v.description(
                          "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
                  ),
                ),
              ),
              ticker: v.pipe(v.string(), v.description('The ticker symbol for the asset.')),
              timeframe: v.optional(
                v.pipe(
                  v.picklist(['DELAYED', 'REAL-TIME']),
                  v.description('The time relevance of the data.'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.picklist(['stocks', 'options', 'fx', 'crypto', 'indices']),
                  v.description('The asset class for this ticker.'),
                ),
              ),
              underlying_asset: v.optional(
                v.pipe(
                  v.object({
                    change_to_break_even: v.pipe(
                      v.number(),
                      v.description('The change in price for the contract to break even.'),
                    ),
                    last_updated: v.optional(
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
                          'The nanosecond timestamp of when this information was updated.',
                        ),
                      ),
                    ),
                    price: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                        ),
                      ),
                    ),
                    ticker: v.pipe(
                      v.string(),
                      v.description("The ticker symbol for the contract's underlying asset."),
                    ),
                    timeframe: v.optional(
                      v.pipe(
                        v.picklist(['DELAYED', 'REAL-TIME']),
                        v.description('The time relevance of the data.'),
                      ),
                    ),
                    value: v.optional(
                      v.pipe(v.number(), v.description('The value of the underlying index.')),
                    ),
                  }),
                  v.description(
                    'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                  ),
                ),
              ),
              value: v.optional(v.pipe(v.number(), v.description('Value of Index.'))),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SnapshotIndices = os
  .route({
    method: 'GET',
    path: '/v3/snapshot/indices',
    tags: ['indices:snapshot'],
    summary: 'Indices Snapshot',
    description: 'Get a Snapshot of indices data for said tickers',
    successDescription: 'Snapshots for indices data of the underlying ticker',
  })
  .input(
    v.object({
      'ticker.any_of': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('ticker'), 'ticker'), v.metadata({ examples: ['ticker'] })),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              error: v.optional(
                v.pipe(v.string(), v.description('The error while looking for this ticker.')),
              ),
              last_updated: v.optional(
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
                  v.description('The nanosecond timestamp of when this information was updated.'),
                ),
              ),
              market_status: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The market status for the market that trades this ticker.'),
                ),
              ),
              message: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The error message while looking for this ticker.'),
                ),
              ),
              name: v.optional(v.pipe(v.string(), v.description('Name of Index.'))),
              session: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      change: v.pipe(
                        v.number(),
                        v.description(
                          'The value of the change for the index from the previous trading day.',
                        ),
                      ),
                      change_percent: v.pipe(
                        v.number(),
                        v.description(
                          'The percent of the change for the index from the previous trading day.',
                        ),
                      ),
                      close: v.pipe(
                        v.number(),
                        v.description('The closing value for the index of the day.'),
                      ),
                      high: v.pipe(
                        v.number(),
                        v.description('The highest value for the index of the day.'),
                      ),
                      low: v.pipe(
                        v.number(),
                        v.description('The lowest value for the index of the day.'),
                      ),
                      open: v.pipe(
                        v.number(),
                        v.description('The open value for the index of the day.'),
                      ),
                      previous_close: v.pipe(
                        v.number(),
                        v.description('The closing value for the index of previous trading day.'),
                      ),
                    }),
                  ),
                  v.description(
                    'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
                  ),
                ),
              ),
              ticker: v.pipe(v.string(), v.description('Ticker of asset queried.')),
              timeframe: v.optional(
                v.pipe(
                  v.picklist(['DELAYED', 'REAL-TIME']),
                  v.description('The time relevance of the data.'),
                ),
              ),
              type: v.optional(v.pipe(v.literal('indices'), v.description('The indices market.'))),
              value: v.optional(v.pipe(v.number(), v.description('Value of Index.'))),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SnapshotOptionsUnderlyingAsset = os
  .route({
    method: 'GET',
    path: '/v3/snapshot/options/{underlyingAsset}',
    tags: ['options:snapshot'],
    summary: 'Options Chain',
    description: 'Get the snapshot of all options contracts for an underlying ticker.',
    successDescription: 'Snapshots for options contracts of the underlying ticker',
  })
  .input(
    v.object({
      underlyingAsset: v.string(),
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
      expiration_date: v.optional(v.string()),
      contract_type: v.optional(v.picklist(['call', 'put'])),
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
      'expiration_date.gte': v.optional(v.string()),
      'expiration_date.gt': v.optional(v.string()),
      'expiration_date.lte': v.optional(v.string()),
      'expiration_date.lt': v.optional(v.string()),
      order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['ticker', 'expiration_date', 'strike_price']), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                break_even_price: v.pipe(
                  v.number(),
                  v.description(
                    'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                  ),
                ),
                day: v.pipe(
                  v.object({
                    change: v.pipe(
                      v.number(),
                      v.description(
                        'The value of the price change for the contract from the previous trading day.',
                      ),
                    ),
                    change_percent: v.pipe(
                      v.number(),
                      v.description(
                        'The percent of the price change for the contract from the previous trading day.',
                      ),
                    ),
                    close: v.pipe(
                      v.number(),
                      v.description('The closing price for the contract of the day.'),
                    ),
                    high: v.pipe(
                      v.number(),
                      v.description('The highest price for the contract of the day.'),
                    ),
                    last_updated: v.optional(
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
                          'The nanosecond timestamp of when this information was updated.',
                        ),
                      ),
                    ),
                    low: v.pipe(
                      v.number(),
                      v.description('The lowest price for the contract of the day.'),
                    ),
                    open: v.pipe(
                      v.number(),
                      v.description('The open price for the contract of the day.'),
                    ),
                    previous_close: v.pipe(
                      v.number(),
                      v.description('The closing price for the contract of previous trading day.'),
                    ),
                    volume: v.pipe(
                      v.number(),
                      v.description('The trading volume for the contract of the day.'),
                    ),
                    vwap: v.pipe(
                      v.number(),
                      v.description(
                        'The trading volume weighted average price for the contract of the day.',
                      ),
                    ),
                  }),
                  v.description('The most recent daily bar for this contract.'),
                ),
                details: v.pipe(
                  v.object({
                    contract_type: v.pipe(
                      v.picklist(['put', 'call', 'other']),
                      v.description(
                        'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                      ),
                    ),
                    exercise_style: v.pipe(
                      v.picklist(['american', 'european', 'bermudan']),
                      v.description(
                        'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                      ),
                    ),
                    expiration_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The contract's expiration date in YYYY-MM-DD format."),
                    ),
                    shares_per_contract: v.pipe(
                      v.number(),
                      v.description('The number of shares per contract for this contract.'),
                    ),
                    strike_price: v.pipe(
                      v.number(),
                      v.description('The strike price of the option contract.'),
                    ),
                    ticker: v.pipe(v.string(), v.description('The ticker symbol for the asset.')),
                  }),
                  v.description('The details for this contract.'),
                ),
                fmv: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                ),
                fmv_last_updated: v.optional(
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
                      'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                    ),
                  ),
                ),
                greeks: v.optional(
                  v.pipe(
                    v.object({
                      delta: v.pipe(
                        v.number(),
                        v.description(
                          "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                        ),
                      ),
                      gamma: v.pipe(
                        v.number(),
                        v.description(
                          'The change in delta per $0.01 change in the price of the underlying asset.',
                        ),
                      ),
                      theta: v.pipe(
                        v.number(),
                        v.description("The change in the option's price per day."),
                      ),
                      vega: v.pipe(
                        v.number(),
                        v.description(
                          "The change in the option's price per 1% increment in volatility.",
                        ),
                      ),
                    }),
                    v.description(
                      'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                    ),
                  ),
                ),
                implied_volatility: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                    ),
                  ),
                ),
                last_quote: v.pipe(
                  v.object({
                    ask: v.pipe(v.number(), v.description('The ask price.')),
                    ask_exchange: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    ),
                    ask_size: v.pipe(v.number(), v.description('The ask size.')),
                    bid: v.pipe(v.number(), v.description('The bid price.')),
                    bid_exchange: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    ),
                    bid_size: v.pipe(v.number(), v.description('The bid size.')),
                    last_updated: v.optional(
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
                          'The nanosecond timestamp of when this information was updated.',
                        ),
                      ),
                    ),
                    midpoint: v.pipe(
                      v.number(),
                      v.description('The average of the bid and ask price.'),
                    ),
                    timeframe: v.optional(
                      v.pipe(
                        v.picklist(['DELAYED', 'REAL-TIME']),
                        v.description('The time relevance of the data.'),
                      ),
                    ),
                  }),
                  v.description(
                    'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                  ),
                ),
                last_trade: v.optional(
                  v.pipe(
                    v.object({
                      conditions: v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The condition code.'),
                            ),
                          ),
                          v.description(
                            'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                          ),
                        ),
                      ),
                      exchange: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                      price: v.pipe(
                        v.number(),
                        v.description(
                          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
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
                      size: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('The size of a trade (also known as volume).'),
                      ),
                      timeframe: v.optional(
                        v.pipe(
                          v.picklist(['DELAYED', 'REAL-TIME']),
                          v.description('The time relevance of the data.'),
                        ),
                      ),
                    }),
                    v.description(
                      'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                    ),
                  ),
                ),
                open_interest: v.pipe(
                  v.number(),
                  v.description(
                    'The quantity of this contract held at the end of the last trading day.',
                  ),
                ),
                underlying_asset: v.pipe(
                  v.object({
                    change_to_break_even: v.pipe(
                      v.number(),
                      v.description('The change in price for the contract to break even.'),
                    ),
                    last_updated: v.optional(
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
                          'The nanosecond timestamp of when this information was updated.',
                        ),
                      ),
                    ),
                    price: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                        ),
                      ),
                    ),
                    ticker: v.pipe(
                      v.string(),
                      v.description("The ticker symbol for the contract's underlying asset."),
                    ),
                    timeframe: v.optional(
                      v.pipe(
                        v.picklist(['DELAYED', 'REAL-TIME']),
                        v.description('The time relevance of the data.'),
                      ),
                    ),
                    value: v.optional(
                      v.pipe(v.number(), v.description('The value of the underlying index.')),
                    ),
                  }),
                  v.description(
                    'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                  ),
                ),
              }),
              v.description('Contains the requested snapshot data for the specified contract.'),
            ),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SnapshotOptionsUnderlyingAssetOptionContract = os
  .route({
    method: 'GET',
    path: '/v3/snapshot/options/{underlyingAsset}/{optionContract}',
    tags: ['options:snapshot'],
    summary: 'Option Contract',
    description: 'Get the snapshot of an option contract for a stock equity.',
    successDescription: 'Snapshot of the option contract.',
  })
  .input(v.object({ underlyingAsset: v.string(), optionContract: v.string() }))
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.pipe(
          v.object({
            break_even_price: v.pipe(
              v.number(),
              v.description(
                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
              ),
            ),
            day: v.pipe(
              v.object({
                change: v.pipe(
                  v.number(),
                  v.description(
                    'The value of the price change for the contract from the previous trading day.',
                  ),
                ),
                change_percent: v.pipe(
                  v.number(),
                  v.description(
                    'The percent of the price change for the contract from the previous trading day.',
                  ),
                ),
                close: v.pipe(
                  v.number(),
                  v.description('The closing price for the contract of the day.'),
                ),
                high: v.pipe(
                  v.number(),
                  v.description('The highest price for the contract of the day.'),
                ),
                last_updated: v.optional(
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
                    v.description('The nanosecond timestamp of when this information was updated.'),
                  ),
                ),
                low: v.pipe(
                  v.number(),
                  v.description('The lowest price for the contract of the day.'),
                ),
                open: v.pipe(
                  v.number(),
                  v.description('The open price for the contract of the day.'),
                ),
                previous_close: v.pipe(
                  v.number(),
                  v.description('The closing price for the contract of previous trading day.'),
                ),
                volume: v.pipe(
                  v.number(),
                  v.description('The trading volume for the contract of the day.'),
                ),
                vwap: v.pipe(
                  v.number(),
                  v.description(
                    'The trading volume weighted average price for the contract of the day.',
                  ),
                ),
              }),
              v.description('The most recent daily bar for this contract.'),
            ),
            details: v.pipe(
              v.object({
                contract_type: v.pipe(
                  v.picklist(['put', 'call', 'other']),
                  v.description(
                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                  ),
                ),
                exercise_style: v.pipe(
                  v.picklist(['american', 'european', 'bermudan']),
                  v.description(
                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                  ),
                ),
                expiration_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The contract's expiration date in YYYY-MM-DD format."),
                ),
                shares_per_contract: v.pipe(
                  v.number(),
                  v.description('The number of shares per contract for this contract.'),
                ),
                strike_price: v.pipe(
                  v.number(),
                  v.description('The strike price of the option contract.'),
                ),
                ticker: v.pipe(v.string(), v.description('The ticker symbol for the asset.')),
              }),
              v.description('The details for this contract.'),
            ),
            fmv: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                ),
              ),
            ),
            fmv_last_updated: v.optional(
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
                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                ),
              ),
            ),
            greeks: v.optional(
              v.pipe(
                v.object({
                  delta: v.pipe(
                    v.number(),
                    v.description(
                      "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                    ),
                  ),
                  gamma: v.pipe(
                    v.number(),
                    v.description(
                      'The change in delta per $0.01 change in the price of the underlying asset.',
                    ),
                  ),
                  theta: v.pipe(
                    v.number(),
                    v.description("The change in the option's price per day."),
                  ),
                  vega: v.pipe(
                    v.number(),
                    v.description(
                      "The change in the option's price per 1% increment in volatility.",
                    ),
                  ),
                }),
                v.description(
                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                ),
              ),
            ),
            implied_volatility: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                ),
              ),
            ),
            last_quote: v.pipe(
              v.object({
                ask: v.pipe(v.number(), v.description('The ask price.')),
                ask_exchange: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    ),
                  ),
                ),
                ask_size: v.pipe(v.number(), v.description('The ask size.')),
                bid: v.pipe(v.number(), v.description('The bid price.')),
                bid_exchange: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    ),
                  ),
                ),
                bid_size: v.pipe(v.number(), v.description('The bid size.')),
                last_updated: v.optional(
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
                    v.description('The nanosecond timestamp of when this information was updated.'),
                  ),
                ),
                midpoint: v.pipe(
                  v.number(),
                  v.description('The average of the bid and ask price.'),
                ),
                timeframe: v.optional(
                  v.pipe(
                    v.picklist(['DELAYED', 'REAL-TIME']),
                    v.description('The time relevance of the data.'),
                  ),
                ),
              }),
              v.description(
                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
              ),
            ),
            last_trade: v.optional(
              v.pipe(
                v.object({
                  conditions: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The condition code.'),
                        ),
                      ),
                      v.description(
                        'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                      ),
                    ),
                  ),
                  exchange: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    ),
                  ),
                  price: v.pipe(
                    v.number(),
                    v.description(
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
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
                  size: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The size of a trade (also known as volume).'),
                  ),
                  timeframe: v.optional(
                    v.pipe(
                      v.picklist(['DELAYED', 'REAL-TIME']),
                      v.description('The time relevance of the data.'),
                    ),
                  ),
                }),
                v.description(
                  'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                ),
              ),
            ),
            open_interest: v.pipe(
              v.number(),
              v.description(
                'The quantity of this contract held at the end of the last trading day.',
              ),
            ),
            underlying_asset: v.pipe(
              v.object({
                change_to_break_even: v.pipe(
                  v.number(),
                  v.description('The change in price for the contract to break even.'),
                ),
                last_updated: v.optional(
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
                    v.description('The nanosecond timestamp of when this information was updated.'),
                  ),
                ),
                price: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                    ),
                  ),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description("The ticker symbol for the contract's underlying asset."),
                ),
                timeframe: v.optional(
                  v.pipe(
                    v.picklist(['DELAYED', 'REAL-TIME']),
                    v.description('The time relevance of the data.'),
                  ),
                ),
                value: v.optional(
                  v.pipe(v.number(), v.description('The value of the underlying index.')),
                ),
              }),
              v.description(
                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
              ),
            ),
          }),
          v.description('Contains the requested snapshot data for the specified contract.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3TradesCryptoTicker = os
  .route({
    method: 'GET',
    path: '/v3/trades/{cryptoTicker}',
    tags: ['crypto:trades'],
    summary: 'Trades',
    description: 'Get trades for a crypto ticker symbol in a given time range.',
    successDescription: 'A list of trades.',
  })
  .input(
    v.object({
      cryptoTicker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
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
          v.metadata({ examples: [10], default: 1000 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.optional(
        v.pipe(v.string(), v.description('A request id assigned by the server.')),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              conditions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The condition code.'),
                    ),
                  ),
                  v.description(
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                  ),
                ),
              ),
              exchange: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
                  ),
                ),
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
                    'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                  ),
                ),
              ),
              price: v.pipe(
                v.number(),
                v.description('The price of the trade in the base currency of the crypto pair.'),
              ),
              received_timestamp: v.optional(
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
                    'The nanosecond accuracy timestamp of when the tick was received by Massive.',
                  ),
                ),
              ),
              size: v.pipe(
                v.number(),
                v.description('The size of a trade (also known as volume).'),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3TradesOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v3/trades/{optionsTicker}',
    tags: ['options:trades'],
    summary: 'Trades',
    description: 'Get trades for an options ticker symbol in a given time range.',
    successDescription: 'A list of trades.',
  })
  .input(
    v.object({
      optionsTicker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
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
          v.metadata({ examples: [10], default: 1000 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.optional(
        v.pipe(v.string(), v.description('A request id assigned by the server.')),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              conditions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The condition code.'),
                    ),
                  ),
                  v.description(
                    'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                  ),
                ),
              ),
              correction: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The trade correction indicator.'),
                ),
              ),
              exchange: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
                  ),
                ),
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
                  'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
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
                    'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
                  ),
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
              size: v.pipe(
                v.number(),
                v.description('The size of a trade (also known as volume).'),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3TradesStockTicker = os
  .route({
    method: 'GET',
    path: '/v3/trades/{stockTicker}',
    tags: ['stocks:trades'],
    summary: 'Trades',
    description: 'Get trades for a ticker symbol in a given time range.',
    successDescription: 'A list of trades.',
  })
  .input(
    v.object({
      stockTicker: v.string(),
      timestamp: v.optional(v.string()),
      'timestamp.gte': v.optional(v.string()),
      'timestamp.gt': v.optional(v.string()),
      'timestamp.lte': v.optional(v.string()),
      'timestamp.lt': v.optional(v.string()),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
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
          v.metadata({ examples: [10], default: 1000 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page of data.'),
        ),
      ),
      request_id: v.optional(
        v.pipe(v.string(), v.description('A request id assigned by the server.')),
      ),
      results: v.optional(
        v.pipe(
          v.array(
            v.object({
              conditions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The condition code.'),
                    ),
                  ),
                  v.description(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ),
              ),
              correction: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The trade correction indicator.'),
                ),
              ),
              decimal_size: v.pipe(
                v.string(),
                v.description(
                  'The size of the trade including the fractional component. This is represented as a decimal string.',
                ),
              ),
              exchange: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                ),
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
                    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
                  ),
                ),
              ),
              price: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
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
                  'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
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
              size: v.pipe(
                v.number(),
                v.description('The size of a trade (also known as volume).'),
              ),
              tape: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                  ),
                ),
              ),
              trf_id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The ID for the Trade Reporting Facility where the trade took place.',
                  ),
                ),
              ),
              trf_timestamp: v.optional(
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
                    'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
                  ),
                ),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
