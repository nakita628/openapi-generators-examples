import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ConversionFromTo: t.procedure
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        amount: v.optional(v.number(), 1),
        precision: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          2,
        ),
      }),
    )
    .output(
      v.object({
        converted: v.pipe(v.number(), v.description('The result of the conversion.')),
        from: v.pipe(v.string(), v.description('The "from" currency symbol.')),
        initialAmount: v.pipe(v.number(), v.description('The amount to convert.')),
        last: v.optional(
          v.pipe(
            v.object({
              ask: v.pipe(v.number(), v.description('The ask price.')),
              bid: v.pipe(v.number(), v.description('The bid price.')),
              exchange: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
              timestamp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The Unix millisecond timestamp.'),
              ),
            }),
            v.description(
              'Contains the requested quote data for the specified forex currency pair.',
            ),
          ),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
        symbol: v.pipe(
          v.string(),
          v.description('The symbol pair that was evaluated from the request.'),
        ),
        to: v.pipe(v.string(), v.description('The "to" currency symbol.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricCryptoFromToDate: t.procedure
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.intersect([
        v.pipe(v.string(), v.description("The status of this request's response.")),
        v.object({
          day: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date that was evaluated from the request.'),
          ),
          map: v.pipe(v.object({}), v.description('A map for shortened result keys.')),
          msLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The milliseconds of latency for the query results.'),
          ),
          symbol: v.pipe(
            v.string(),
            v.description('The symbol pair that was evaluated from the request.'),
          ),
          ticks: v.array(
            v.object({
              c: v.pipe(
                v.array(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                ),
                v.description(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              ),
              i: v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
              ),
              p: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
              ),
              s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              ),
            }),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricForexFromToDate: t.procedure
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.intersect([
        v.object({
          status: v.pipe(v.string(), v.description("The status of this request's response.")),
        }),
        v.object({
          day: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date that was evaluated from the request.'),
          ),
          map: v.pipe(v.object({}), v.description('A map for shortened result keys.')),
          msLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The milliseconds of latency for the query results.'),
          ),
          pair: v.pipe(
            v.string(),
            v.description('The currency pair that was evaluated from the request.'),
          ),
          ticks: v.array(
            v.object({
              a: v.pipe(v.number(), v.description('The ask price.')),
              b: v.pipe(v.number(), v.description('The bid price.')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
            }),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaCryptoTicker: t.procedure
    .input(
      v.object({
        cryptoTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the EMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaFxTicker: t.procedure
    .input(
      v.object({
        fxTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the EMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaIndicesTicker: t.procedure
    .input(
      v.object({
        indicesTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the EMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaOptionsTicker: t.procedure
    .input(
      v.object({
        optionsTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the EMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaStockTicker: t.procedure
    .input(
      v.object({
        stockTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the EMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdCryptoTicker: t.procedure
    .input(
      v.object({
        cryptoTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        short_window: v.optional(v.pipe(v.number(), v.integer()), 12),
        long_window: v.optional(v.pipe(v.number(), v.integer()), 26),
        signal_window: v.optional(v.pipe(v.number(), v.integer()), 9),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      histogram: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                        ),
                      ),
                      signal: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                ),
              ),
            }),
          ),
          v.description('The results of the MACD indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdFxTicker: t.procedure
    .input(
      v.object({
        fxTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        short_window: v.optional(v.pipe(v.number(), v.integer()), 12),
        long_window: v.optional(v.pipe(v.number(), v.integer()), 26),
        signal_window: v.optional(v.pipe(v.number(), v.integer()), 9),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      histogram: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                        ),
                      ),
                      signal: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                ),
              ),
            }),
          ),
          v.description('The results of the MACD indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdIndicesTicker: t.procedure
    .input(
      v.object({
        indicesTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        short_window: v.optional(v.pipe(v.number(), v.integer()), 12),
        long_window: v.optional(v.pipe(v.number(), v.integer()), 26),
        signal_window: v.optional(v.pipe(v.number(), v.integer()), 9),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      histogram: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                        ),
                      ),
                      signal: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                ),
              ),
            }),
          ),
          v.description('The results of the MACD indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdOptionsTicker: t.procedure
    .input(
      v.object({
        optionsTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        short_window: v.optional(v.pipe(v.number(), v.integer()), 12),
        long_window: v.optional(v.pipe(v.number(), v.integer()), 26),
        signal_window: v.optional(v.pipe(v.number(), v.integer()), 9),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      histogram: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                        ),
                      ),
                      signal: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                ),
              ),
            }),
          ),
          v.description('The results of the MACD indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdStockTicker: t.procedure
    .input(
      v.object({
        stockTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        short_window: v.optional(v.pipe(v.number(), v.integer()), 12),
        long_window: v.optional(v.pipe(v.number(), v.integer()), 26),
        signal_window: v.optional(v.pipe(v.number(), v.integer()), 9),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      histogram: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                        ),
                      ),
                      signal: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                ),
              ),
            }),
          ),
          v.description('The results of the MACD indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiCryptoTicker: t.procedure
    .input(
      v.object({
        cryptoTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        window: v.optional(v.pipe(v.number(), v.integer()), 14),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the RSI indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiFxTicker: t.procedure
    .input(
      v.object({
        fxTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 14),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the RSI indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiIndicesTicker: t.procedure
    .input(
      v.object({
        indicesTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 14),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the RSI indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiOptionsTicker: t.procedure
    .input(
      v.object({
        optionsTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 14),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the RSI indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiStockTicker: t.procedure
    .input(
      v.object({
        stockTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 14),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the RSI indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaCryptoTicker: t.procedure
    .input(
      v.object({
        cryptoTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the SMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaFxTicker: t.procedure
    .input(
      v.object({
        fxTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the SMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaIndicesTicker: t.procedure
    .input(
      v.object({
        indicesTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the SMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaOptionsTicker: t.procedure
    .input(
      v.object({
        optionsTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the SMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaStockTicker: t.procedure
    .input(
      v.object({
        stockTicker: v.string(),
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(v.boolean(), true),
        window: v.optional(v.pipe(v.number(), v.integer()), 50),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(v.boolean(), false),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(5000)), 10),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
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
        results: v.pipe(
          v.partial(
            v.object({
              underlying: v.pipe(
                v.partial(
                  v.object({
                    aggregates: v.pipe(
                      v.array(
                        v.object({
                          c: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The close price for the symbol in the given time period.',
                            ),
                          ),
                          h: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The highest price for the symbol in the given time period.',
                            ),
                          ),
                          l: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The lowest price for the symbol in the given time period.',
                            ),
                          ),
                          n: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of transactions in the aggregate window.'),
                          ),
                          o: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The open price for the symbol in the given time period.',
                            ),
                          ),
                          otc: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              ),
                            ),
                          ),
                          t: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Unix Msec timestamp for the start of the aggregate window.',
                            ),
                          ),
                          v: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The trading volume of the symbol in the given time period.',
                            ),
                          ),
                          vw: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The volume weighted average price.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The array of aggregates used in the calculation of this indicator.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL which can be used to request the underlying aggregates used in this request.',
                      ),
                    ),
                  }),
                ),
                v.description('The underlying aggregates used.'),
              ),
              values: v.pipe(
                v.array(
                  v.partial(
                    v.object({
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                        ),
                      ),
                      value: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Timestamp or indicator value.'),
              ),
            }),
          ),
          v.description('The results of the SMA indicator calculation.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastCryptoFromTo: t.procedure
    .input(v.object({ from: v.string(), to: v.string() }))
    .output(
      v.object({
        last: v.optional(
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
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                  ),
                ),
              ),
              exchange: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
                ),
              ),
              price: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                ),
              ),
              size: v.pipe(
                v.number(),
                v.description('The size of a trade (also known as volume).'),
              ),
              timestamp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The Unix millisecond timestamp.'),
              ),
            }),
            v.description(
              'Contains the requested trade data for the specified cryptocurrency pair.',
            ),
          ),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
        symbol: v.pipe(
          v.string(),
          v.description('The symbol pair that was evaluated from the request.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastQuoteCurrenciesFromTo: t.procedure
    .input(v.object({ from: v.string(), to: v.string() }))
    .output(
      v.object({
        last: v.optional(
          v.pipe(
            v.object({
              ask: v.pipe(v.number(), v.description('The ask price.')),
              bid: v.pipe(v.number(), v.description('The bid price.')),
              exchange: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
              timestamp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The Unix millisecond timestamp.'),
              ),
            }),
            v.description(
              'Contains the requested quote data for the specified forex currency pair.',
            ),
          ),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
        symbol: v.pipe(
          v.string(),
          v.description('The symbol pair that was evaluated from the request.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusNow: t.procedure
    .output(
      v.partial(
        v.object({
          afterHours: v.pipe(
            v.boolean(),
            v.description('Whether or not the market is in post-market hours.'),
          ),
          currencies: v.pipe(
            v.partial(
              v.object({
                crypto: v.pipe(v.string(), v.description('The status of the crypto market.')),
                fx: v.pipe(v.string(), v.description('The status of the forex market.')),
              }),
            ),
            v.description('Contains the status of various currency markets.'),
          ),
          earlyHours: v.pipe(
            v.boolean(),
            v.description('Whether or not the market is in pre-market hours.'),
          ),
          exchanges: v.pipe(
            v.partial(
              v.object({
                nasdaq: v.pipe(v.string(), v.description('The status of the Nasdaq market.')),
                nyse: v.pipe(v.string(), v.description('The status of the NYSE market.')),
                otc: v.pipe(v.string(), v.description('The status of the OTC market.')),
              }),
            ),
            v.description(
              'Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).',
            ),
          ),
          indicesGroups: v.pipe(
            v.partial(
              v.object({
                cccy: v.pipe(
                  v.string(),
                  v.description(
                    'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
                  ),
                ),
                cgi: v.pipe(
                  v.string(),
                  v.description('The status of Cboe Global Indices ("CGI") trading hours.'),
                ),
                dow_jones: v.pipe(
                  v.string(),
                  v.description('The status of Dow Jones indices trading hours'),
                ),
                ftse_russell: v.pipe(
                  v.string(),
                  v.description(
                    'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
                  ),
                ),
                msci: v.pipe(
                  v.string(),
                  v.description(
                    'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
                  ),
                ),
                mstar: v.pipe(
                  v.string(),
                  v.description('The status of Morningstar ("MSTAR") indices trading hours.'),
                ),
                mstarc: v.pipe(
                  v.string(),
                  v.description(
                    'The status of Morningstar Customer ("MSTARC") indices trading hours.',
                  ),
                ),
                nasdaq: v.pipe(
                  v.string(),
                  v.description(
                    'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
                  ),
                ),
                s_and_p: v.pipe(
                  v.string(),
                  v.description('The status of Standard & Poor\'s ("S&P") indices trading hours.'),
                ),
                societe_generale: v.pipe(
                  v.string(),
                  v.description('The status of Societe Generale indices trading hours.'),
                ),
              }),
            ),
            v.description(
              'Contains the status of various index groups (e.g., MSCI, FTSE Russell).',
            ),
          ),
          market: v.pipe(v.string(), v.description('The status of the market as a whole.')),
          overnight: v.pipe(
            v.boolean(),
            v.description(
              'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
            ),
          ),
          serverTime: v.pipe(
            v.string(),
            v.description(
              'The current time of the server, returned as a date-time in RFC3339 format.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusUpcoming: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            close: v.pipe(
              v.string(),
              v.description("The market close time on the holiday (if it's not closed)."),
            ),
            date: v.pipe(v.string(), v.description('The date of the holiday.')),
            exchange: v.pipe(v.string(), v.description('Which market the record is for.')),
            name: v.pipe(v.string(), v.description('The name of the holiday.')),
            open: v.pipe(
              v.string(),
              v.description("The market open time on the holiday (if it's not closed)."),
            ),
            status: v.pipe(v.string(), v.description('The status of the market on the holiday.')),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseCryptoFromToDate: t.procedure
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        adjusted: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        close: v.pipe(
          v.number(),
          v.description('The close price for the symbol in the given time period.'),
        ),
        closingTrades: v.pipe(
          v.array(
            v.object({
              c: v.pipe(
                v.array(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                ),
                v.description(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              ),
              i: v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
              ),
              p: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
              ),
              s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
        day: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The date requested.'),
        ),
        isUTC: v.pipe(
          v.boolean(),
          v.description('Whether or not the timestamps are in UTC timezone.'),
        ),
        open: v.pipe(
          v.number(),
          v.description('The open price for the symbol in the given time period.'),
        ),
        openTrades: v.pipe(
          v.array(
            v.object({
              c: v.pipe(
                v.array(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                ),
                v.description(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              ),
              i: v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
              ),
              p: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
              ),
              s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              ),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
        symbol: v.pipe(
          v.string(),
          v.description('The symbol pair that was evaluated from the request.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseIndicesTickerDate: t.procedure
    .input(v.object({ indicesTicker: v.string(), date: v.string() }))
    .output(
      v.object({
        afterHours: v.optional(
          v.pipe(
            v.number(),
            v.description('The close value of the ticker symbol in after hours trading.'),
          ),
        ),
        close: v.pipe(
          v.number(),
          v.description('The close value for the symbol in the given time period.'),
        ),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The requested date.'),
        ),
        high: v.pipe(
          v.number(),
          v.description('The highest value for the symbol in the given time period.'),
        ),
        low: v.pipe(
          v.number(),
          v.description('The lowest value for the symbol in the given time period.'),
        ),
        open: v.pipe(
          v.number(),
          v.description('The open value for the symbol in the given time period.'),
        ),
        preMarket: v.optional(
          v.pipe(
            v.number(),
            v.description('The open value of the ticker symbol in pre-market trading.'),
          ),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
        symbol: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseOptionsTickerDate: t.procedure
    .input(
      v.object({
        optionsTicker: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        adjusted: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        afterHours: v.optional(
          v.pipe(
            v.number(),
            v.description('The close price of the ticker symbol in after hours trading.'),
          ),
        ),
        close: v.pipe(
          v.number(),
          v.description('The close price for the symbol in the given time period.'),
        ),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The requested date.'),
        ),
        high: v.pipe(
          v.number(),
          v.description('The highest price for the symbol in the given time period.'),
        ),
        low: v.pipe(
          v.number(),
          v.description('The lowest price for the symbol in the given time period.'),
        ),
        open: v.pipe(
          v.number(),
          v.description('The open price for the symbol in the given time period.'),
        ),
        otc: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
          ),
        ),
        preMarket: v.optional(
          v.pipe(
            v.number(),
            v.description('The open price of the ticker symbol in pre-market trading.'),
          ),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
        symbol: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
        volume: v.pipe(
          v.number(),
          v.description('The trading volume of the symbol in the given time period.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseStocksTickerDate: t.procedure
    .input(
      v.object({
        stocksTicker: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        adjusted: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        afterHours: v.optional(
          v.pipe(
            v.number(),
            v.description('The close price of the ticker symbol in after hours trading.'),
          ),
        ),
        close: v.pipe(
          v.number(),
          v.description('The close price for the symbol in the given time period.'),
        ),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The requested date.'),
        ),
        high: v.pipe(
          v.number(),
          v.description('The highest price for the symbol in the given time period.'),
        ),
        low: v.pipe(
          v.number(),
          v.description('The lowest price for the symbol in the given time period.'),
        ),
        open: v.pipe(
          v.number(),
          v.description('The open price for the symbol in the given time period.'),
        ),
        otc: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
          ),
        ),
        preMarket: v.optional(
          v.pipe(
            v.number(),
            v.description('The open price of the ticker symbol in pre-market trading.'),
          ),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
        symbol: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
        volume: v.pipe(
          v.number(),
          v.description('The trading volume of the symbol in the given time period.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceIpos: t.procedure
    .input(
      v.object({
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        us_code: v.optional(v.string()),
        'us_code.any_of': v.optional(v.string()),
        'us_code.gt': v.optional(v.string()),
        'us_code.gte': v.optional(v.string()),
        'us_code.lt': v.optional(v.string()),
        'us_code.lte': v.optional(v.string()),
        isin: v.optional(v.string()),
        'isin.any_of': v.optional(v.string()),
        'isin.gt': v.optional(v.string()),
        'isin.gte': v.optional(v.string()),
        'isin.lt': v.optional(v.string()),
        'isin.lte': v.optional(v.string()),
        listing_date: v.optional(v.string()),
        'listing_date.gt': v.optional(v.string()),
        'listing_date.gte': v.optional(v.string()),
        'listing_date.lt': v.optional(v.string()),
        'listing_date.lte': v.optional(v.string()),
        ipo_status: v.optional(
          v.picklist([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ]),
        ),
        'ipo_status.any_of': v.optional(
          v.picklist([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ]),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 10),
        sort: v.optional(v.string(), 'listing_date.desc'),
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
                announced_date: v.pipe(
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
                  v.description('The date when the IPO event was announced.'),
                ),
                currency_code: v.pipe(
                  v.string(),
                  v.description('Underlying currency of the security.'),
                ),
                final_issue_price: v.pipe(
                  v.number(),
                  v.description(
                    'The price set by the company and its underwriters before the IPO goes live.',
                  ),
                ),
                highest_offer_price: v.pipe(
                  v.number(),
                  v.description(
                    'The highest price within the IPO price range that the company might use to price the shares.',
                  ),
                ),
                ipo_status: v.pipe(v.string(), v.description('The status of the IPO.')),
                isin: v.pipe(
                  v.string(),
                  v.description(
                    'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                  ),
                ),
                issuer_name: v.pipe(v.string(), v.description('Name of issuer.')),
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
                  v.description('The date when the IPO event was last modified.'),
                ),
                listing_date: v.pipe(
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
                  v.description('First trading date for the newly listed entity.'),
                ),
                lot_size: v.pipe(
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
                    'The minimum number of shares that an investor may apply for during an IPO.',
                  ),
                ),
                lowest_offer_price: v.pipe(
                  v.number(),
                  v.description(
                    'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                  ),
                ),
                max_shares_offered: v.pipe(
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
                    'The upper limit of the shares that the company is offering to investors.',
                  ),
                ),
                min_shares_offered: v.pipe(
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
                    'The lower limit of shares that the company is willing to sell in the IPO.',
                  ),
                ),
                primary_exchange: v.pipe(
                  v.string(),
                  v.description(
                    'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                  ),
                ),
                security_description: v.pipe(
                  v.string(),
                  v.description('A brief description of the security. e.g. Class A Shares'),
                ),
                security_type: v.pipe(
                  v.string(),
                  v.description(
                    'The classification of the stock. For example, CS stands for Common Stock.',
                  ),
                ),
                shares_outstanding: v.pipe(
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
                    'The total number of shares that the company has issued and are held by investors.',
                  ),
                ),
                ticker: v.pipe(v.string(), v.description('The ticker symbol of the IPO event.')),
                total_offer_size: v.pipe(
                  v.number(),
                  v.description('The total amount raised by the company for IPO.'),
                ),
                us_code: v.pipe(
                  v.string(),
                  v.description(
                    'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilings: t.procedure
    .input(
      v.object({
        type: v.optional(v.pipe(v.picklist(['10-K', '10-Q']), v.description('Filing Type'))),
        filing_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        period_of_report_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        has_xbrl: v.optional(v.nullable(v.boolean())),
        'entities.company_data.name': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Facebook Inc'] })),
        ),
        'entities.company_data.cik': v.optional(
          v.pipe(v.string(), v.description('Central Index Key (CIK) Number')),
        ),
        'entities.company_data.ticker': v.optional(v.pipe(v.string(), v.description('Ticker'))),
        'entities.company_data.sic': v.optional(
          v.pipe(v.string(), v.description('Standard Industrial Classification (SIC)')),
        ),
        'filing_date.gte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'filing_date.gt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'filing_date.lte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'filing_date.lt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.gte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.gt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.lte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.lt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'entities.company_data.name.search': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 10),
          v.metadata({ examples: [10] }),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['filing_date', 'period_of_report_date']), 'filing_date'),
          v.metadata({ examples: ['filing_date'] }),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next_url: v.optional(v.string()),
        request_id: v.string(),
        results: v.array(
          v.pipe(
            v.looseObject({
              acceptance_datetime: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                  ),
                ),
              ),
              accession_number: v.pipe(v.string(), v.description('Filing Accession Number')),
              entities: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      company_data: v.optional(
                        v.object({
                          cik: v.pipe(v.string(), v.description('Central Index Key (CIK) Number')),
                          name: v.pipe(v.string(), v.metadata({ examples: ['Facebook Inc'] })),
                          sic: v.pipe(
                            v.string(),
                            v.description('Standard Industrial Classification (SIC)'),
                          ),
                          ticker: v.optional(v.pipe(v.string(), v.description('Ticker'))),
                        }),
                      ),
                      relation: v.pipe(
                        v.literal('filer'),
                        v.description('Relationship of this entity to the filing.'),
                      ),
                    }),
                    v.description('A filing entity (e.g. the document filer).'),
                  ),
                ),
                v.description('Entities related to the filing (e.g. the document filers).'),
              ),
              files_count: v.pipe(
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
                v.description('The number of files associated with the filing.'),
              ),
              filing_date: v.pipe(
                v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
                v.description('The date when the filing was filed in YYYYMMDD format.'),
                v.metadata({ examples: ['20210101'] }),
              ),
              id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
              period_of_report_date: v.pipe(
                v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
                v.description('The period of report for the filing in YYYYMMDD format.'),
                v.metadata({ examples: ['20210101'] }),
              ),
              source_url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'The source URL is a link back to the upstream source for this filing\ndocument.',
                ),
                v.metadata({
                  examples: [
                    'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                  ],
                }),
              ),
              type: v.pipe(v.picklist(['10-K', '10-Q']), v.description('Filing Type')),
            }),
            v.check((input) => ['download_url'].every((key) => key in input)),
          ),
        ),
        status: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingId: t.procedure
    .input(
      v.object({
        filing_id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
      }),
    )
    .output(
      v.partial(
        v.object({
          results: v.pipe(
            v.looseObject({
              acceptance_datetime: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                  ),
                ),
              ),
              accession_number: v.pipe(v.string(), v.description('Filing Accession Number')),
              entities: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      company_data: v.optional(
                        v.object({
                          cik: v.pipe(v.string(), v.description('Central Index Key (CIK) Number')),
                          name: v.pipe(v.string(), v.metadata({ examples: ['Facebook Inc'] })),
                          sic: v.pipe(
                            v.string(),
                            v.description('Standard Industrial Classification (SIC)'),
                          ),
                          ticker: v.optional(v.pipe(v.string(), v.description('Ticker'))),
                        }),
                      ),
                      relation: v.pipe(
                        v.literal('filer'),
                        v.description('Relationship of this entity to the filing.'),
                      ),
                    }),
                    v.description('A filing entity (e.g. the document filer).'),
                  ),
                ),
                v.description('Entities related to the filing (e.g. the document filers).'),
              ),
              files_count: v.pipe(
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
                v.description('The number of files associated with the filing.'),
              ),
              filing_date: v.pipe(
                v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
                v.description('The date when the filing was filed in YYYYMMDD format.'),
                v.metadata({ examples: ['20210101'] }),
              ),
              id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
              period_of_report_date: v.pipe(
                v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
                v.description('The period of report for the filing in YYYYMMDD format.'),
                v.metadata({ examples: ['20210101'] }),
              ),
              source_url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'The source URL is a link back to the upstream source for this filing\ndocument.',
                ),
                v.metadata({
                  examples: [
                    'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                  ],
                }),
              ),
              type: v.pipe(v.picklist(['10-K', '10-Q']), v.description('Filing Type')),
            }),
            v.check((input) => ['download_url'].every((key) => key in input)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFiles: t.procedure
    .input(
      v.object({
        filing_id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
        sequence: v.optional(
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
            v.description('File Sequence Number'),
          ),
        ),
        filename: v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'sequence.gte': v.optional(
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
            v.description('File Sequence Number'),
          ),
        ),
        'sequence.gt': v.optional(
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
            v.description('File Sequence Number'),
          ),
        ),
        'sequence.lte': v.optional(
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
            v.description('File Sequence Number'),
          ),
        ),
        'sequence.lt': v.optional(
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
            v.description('File Sequence Number'),
          ),
        ),
        'filename.gte': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'filename.gt': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'filename.lte': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'filename.lt': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 10),
          v.metadata({ examples: [10] }),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['sequence', 'filename']), 'sequence'),
          v.metadata({ examples: ['sequence'] }),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next_url: v.optional(v.string()),
        request_id: v.string(),
        results: v.array(
          v.pipe(
            v.pipe(
              v.looseObject({
                description: v.pipe(
                  v.string(),
                  v.description('A description for the contents of the file.'),
                ),
                filename: v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
                id: v.pipe(
                  v.string(),
                  v.description('An identifier unique to the filing for this data entry.'),
                  v.metadata({ examples: ['1'] }),
                ),
                sequence: v.pipe(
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
                  v.description('File Sequence Number'),
                ),
                size_bytes: v.pipe(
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
                  v.description('The size of the file in bytes.'),
                ),
                source_url: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'The source URL is a link back to the upstream source for this file.',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of document contained in the file.'),
                ),
              }),
              v.check((input) => ['file'].every((key) => key in input)),
            ),
            v.description(
              'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
            ),
          ),
        ),
        status: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFilesFileId: t.procedure
    .input(
      v.object({
        filing_id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
        file_id: v.pipe(
          v.string(),
          v.description('An identifier unique to the filing for this data entry.'),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.looseObject({
            description: v.pipe(
              v.string(),
              v.description('A description for the contents of the file.'),
            ),
            filename: v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
            id: v.pipe(
              v.string(),
              v.description('An identifier unique to the filing for this data entry.'),
              v.metadata({ examples: ['1'] }),
            ),
            sequence: v.pipe(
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
              v.description('File Sequence Number'),
            ),
            size_bytes: v.pipe(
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
              v.description('The size of the file in bytes.'),
            ),
            source_url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The source URL is a link back to the upstream source for this file.'),
            ),
            type: v.pipe(v.string(), v.description('The type of document contained in the file.')),
          }),
          v.check((input) => ['file'].every((key) => key in input)),
        ),
        v.description(
          'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RelatedCompaniesTicker: t.procedure
    .input(v.object({ ticker: v.string() }))
    .output(
      v.partial(
        v.object({
          request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
          results: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  ticker: v.pipe(
                    v.string(),
                    v.description('A ticker related to the requested ticker.'),
                  ),
                }),
                v.description('The tickers related to the requested ticker.'),
              ),
            ),
            v.description('An array of results containing the requested data.'),
          ),
          status: v.pipe(v.string(), v.description("The status of this request's response.")),
          ticker: v.pipe(v.string(), v.description('The ticker being queried.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
