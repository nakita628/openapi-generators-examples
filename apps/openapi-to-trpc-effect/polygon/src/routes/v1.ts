import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ConversionFromTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          precision: Schema.Literals([0, 1, 2, 3, 4]).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          converted: Schema.Number.annotate({ description: 'The result of the conversion.' }),
          from: Schema.String.annotate({ description: 'The "from" currency symbol.' }),
          initialAmount: Schema.Number.annotate({ description: 'The amount to convert.' }),
          last: Schema.optionalKey(
            Schema.Struct({
              ask: Schema.Number.annotate({ description: 'The ask price.' }),
              bid: Schema.Number.annotate({ description: 'The bid price.' }),
              exchange: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
              timestamp: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The Unix millisecond timestamp.',
              }),
            }).annotate({
              description:
                'Contains the requested quote data for the specified forex currency pair.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
          symbol: Schema.String.annotate({
            description: 'The symbol pair that was evaluated from the request.',
          }),
          to: Schema.String.annotate({ description: 'The "to" currency symbol.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricCryptoFromToDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: "The status of this request's response." }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                day: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The date that was evaluated from the request.' }),
                map: Schema.Struct({}).annotate({
                  description: 'A map for shortened result keys.',
                }),
                msLatency: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The milliseconds of latency for the query results.',
                }),
                symbol: Schema.String.annotate({
                  description: 'The symbol pair that was evaluated from the request.',
                }),
                ticks: Schema.Array(
                  Schema.Struct({
                    c: Schema.Array(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The condition code.',
                      }),
                    ).annotate({
                      description:
                        'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                    }),
                    i: Schema.String.annotate({
                      description:
                        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                    }),
                    p: Schema.Number.annotate({
                      description:
                        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                    }),
                    s: Schema.Number.annotate({
                      description: 'The size of a trade (also known as volume).\n',
                    }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                    }),
                  }),
                ),
              }),
            )(input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricForexFromToDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            day: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The date that was evaluated from the request.' }),
            map: Schema.Struct({}).annotate({ description: 'A map for shortened result keys.' }),
            msLatency: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The milliseconds of latency for the query results.',
            }),
            pair: Schema.String.annotate({
              description: 'The currency pair that was evaluated from the request.',
            }),
            ticks: Schema.Array(
              Schema.Struct({
                a: Schema.Number.annotate({ description: 'The ask price.' }),
                b: Schema.Number.annotate({ description: 'The bid price.' }),
                t: Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
                x: Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaCryptoTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the EMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaFxTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fxTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the EMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaIndicesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indicesTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the EMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaOptionsTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the EMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaStockTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stockTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the EMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdCryptoTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          short_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          long_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(26)),
          ),
          signal_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  histogram: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    }),
                  ),
                  signal: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              }),
            ),
          }).annotate({ description: 'The results of the MACD indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdFxTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fxTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          short_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          long_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(26)),
          ),
          signal_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  histogram: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    }),
                  ),
                  signal: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              }),
            ),
          }).annotate({ description: 'The results of the MACD indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdIndicesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indicesTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          short_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          long_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(26)),
          ),
          signal_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  histogram: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    }),
                  ),
                  signal: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              }),
            ),
          }).annotate({ description: 'The results of the MACD indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdOptionsTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          short_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          long_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(26)),
          ),
          signal_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  histogram: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    }),
                  ),
                  signal: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              }),
            ),
          }).annotate({ description: 'The results of the MACD indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdStockTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stockTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          short_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          long_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(26)),
          ),
          signal_window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  histogram: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    }),
                  ),
                  signal: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              }),
            ),
          }).annotate({ description: 'The results of the MACD indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiCryptoTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(14)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the RSI indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiFxTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fxTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(14)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the RSI indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiIndicesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indicesTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(14)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the RSI indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiOptionsTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(14)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the RSI indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiStockTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stockTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(14)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the RSI indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaCryptoTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the SMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaFxTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fxTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the SMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaIndicesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indicesTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the SMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaOptionsTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the SMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaStockTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stockTicker: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('day'))),
          adjusted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          window: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefault(Effect.succeed('close')),
          ),
          expand_underlying: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Struct({
            underlying: Schema.optionalKey(
              Schema.Struct({
                aggregates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      c: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'The Unix Msec timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The volume weighted average price.' }),
                    }),
                  ).annotate({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  }),
                ),
              }).annotate({ description: 'The underlying aggregates used.' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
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
                          'The Unix Msec timestamp from the last aggregate used in this calculation.',
                      }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Timestamp or indicator value.' }),
            ),
          }).annotate({ description: 'The results of the SMA indicator calculation.' }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastCryptoFromTo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last: Schema.optionalKey(
            Schema.Struct({
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The condition code.',
                  }),
                ).annotate({
                  description:
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                }),
              ),
              exchange: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
              }),
              price: Schema.Number.annotate({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              }),
              size: Schema.Number.annotate({
                description: 'The size of a trade (also known as volume).',
              }),
              timestamp: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The Unix millisecond timestamp.',
              }),
            }).annotate({
              description:
                'Contains the requested trade data for the specified cryptocurrency pair.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
          symbol: Schema.String.annotate({
            description: 'The symbol pair that was evaluated from the request.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastQuoteCurrenciesFromTo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last: Schema.optionalKey(
            Schema.Struct({
              ask: Schema.Number.annotate({ description: 'The ask price.' }),
              bid: Schema.Number.annotate({ description: 'The bid price.' }),
              exchange: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
              timestamp: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The Unix millisecond timestamp.',
              }),
            }).annotate({
              description:
                'Contains the requested quote data for the specified forex currency pair.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
          symbol: Schema.String.annotate({
            description: 'The symbol pair that was evaluated from the request.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusNow: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          afterHours: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the market is in post-market hours.',
            }),
          ),
          currencies: Schema.optionalKey(
            Schema.Struct({
              crypto: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the crypto market.' }),
              ),
              fx: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the forex market.' }),
              ),
            }).annotate({ description: 'Contains the status of various currency markets.' }),
          ),
          earlyHours: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the market is in pre-market hours.',
            }),
          ),
          exchanges: Schema.optionalKey(
            Schema.Struct({
              nasdaq: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the Nasdaq market.' }),
              ),
              nyse: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the NYSE market.' }),
              ),
              otc: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the OTC market.' }),
              ),
            }).annotate({
              description:
                'Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).',
            }),
          ),
          indicesGroups: Schema.optionalKey(
            Schema.Struct({
              cccy: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
                }),
              ),
              cgi: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The status of Cboe Global Indices ("CGI") trading hours.',
                }),
              ),
              dow_jones: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The status of Dow Jones indices trading hours',
                }),
              ),
              ftse_russell: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
                }),
              ),
              msci: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
                }),
              ),
              mstar: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The status of Morningstar ("MSTAR") indices trading hours.',
                }),
              ),
              mstarc: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The status of Morningstar Customer ("MSTARC") indices trading hours.',
                }),
              ),
              nasdaq: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
                }),
              ),
              s_and_p: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The status of Standard & Poor\'s ("S&P") indices trading hours.',
                }),
              ),
              societe_generale: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The status of Societe Generale indices trading hours.',
                }),
              ),
            }).annotate({
              description:
                'Contains the status of various index groups (e.g., MSCI, FTSE Russell).',
            }),
          ),
          market: Schema.optionalKey(
            Schema.String.annotate({ description: 'The status of the market as a whole.' }),
          ),
          overnight: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
            }),
          ),
          serverTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The current time of the server, returned as a date-time in RFC3339 format.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusUpcoming: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            close: Schema.optionalKey(
              Schema.String.annotate({
                description: "The market close time on the holiday (if it's not closed).",
              }),
            ),
            date: Schema.optionalKey(
              Schema.String.annotate({ description: 'The date of the holiday.' }),
            ),
            exchange: Schema.optionalKey(
              Schema.String.annotate({ description: 'Which market the record is for.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the holiday.' }),
            ),
            open: Schema.optionalKey(
              Schema.String.annotate({
                description: "The market open time on the holiday (if it's not closed).",
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({ description: 'The status of the market on the holiday.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseCryptoFromToDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          adjusted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          close: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          closingTrades: Schema.Array(
            Schema.Struct({
              c: Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The condition code.',
                }),
              ).annotate({
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              }),
              i: Schema.String.annotate({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
              p: Schema.Number.annotate({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
              s: Schema.Number.annotate({
                description: 'The size of a trade (also known as volume).\n',
              }),
              t: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
              x: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              }),
            }),
          ).annotate({ description: 'An array of results containing the requested data.' }),
          day: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The date requested.' }),
          isUTC: Schema.Boolean.annotate({
            description: 'Whether or not the timestamps are in UTC timezone.',
          }),
          open: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          openTrades: Schema.Array(
            Schema.Struct({
              c: Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The condition code.',
                }),
              ).annotate({
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              }),
              i: Schema.String.annotate({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
              p: Schema.Number.annotate({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
              s: Schema.Number.annotate({
                description: 'The size of a trade (also known as volume).\n',
              }),
              t: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
              x: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              }),
            }),
          ).annotate({ description: 'An array of results containing the requested data.' }),
          symbol: Schema.String.annotate({
            description: 'The symbol pair that was evaluated from the request.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseIndicesTickerDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indicesTicker: Schema.String, date: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          afterHours: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The close value of the ticker symbol in after hours trading.',
            }),
          ),
          close: Schema.Number.annotate({
            description: 'The close value for the symbol in the given time period.',
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The requested date.' }),
          high: Schema.Number.annotate({
            description: 'The highest value for the symbol in the given time period.',
          }),
          low: Schema.Number.annotate({
            description: 'The lowest value for the symbol in the given time period.',
          }),
          open: Schema.Number.annotate({
            description: 'The open value for the symbol in the given time period.',
          }),
          preMarket: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The open value of the ticker symbol in pre-market trading.',
            }),
          ),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
          symbol: Schema.String.annotate({
            description: 'The exchange symbol that this item is traded under.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseOptionsTickerDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          adjusted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          afterHours: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The close price of the ticker symbol in after hours trading.',
            }),
          ),
          close: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The requested date.' }),
          high: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          low: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          open: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          preMarket: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The open price of the ticker symbol in pre-market trading.',
            }),
          ),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
          symbol: Schema.String.annotate({
            description: 'The exchange symbol that this item is traded under.',
          }),
          volume: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseStocksTickerDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stocksTicker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          adjusted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          afterHours: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The close price of the ticker symbol in after hours trading.',
            }),
          ),
          close: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The requested date.' }),
          high: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          low: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          open: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          preMarket: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The open price of the ticker symbol in pre-market trading.',
            }),
          ),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
          symbol: Schema.String.annotate({
            description: 'The exchange symbol that this item is traded under.',
          }),
          volume: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceIpos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          us_code: Schema.optionalKey(Schema.String),
          'us_code.any_of': Schema.optionalKey(Schema.String),
          'us_code.gt': Schema.optionalKey(Schema.String),
          'us_code.gte': Schema.optionalKey(Schema.String),
          'us_code.lt': Schema.optionalKey(Schema.String),
          'us_code.lte': Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          'isin.any_of': Schema.optionalKey(Schema.String),
          'isin.gt': Schema.optionalKey(Schema.String),
          'isin.gte': Schema.optionalKey(Schema.String),
          'isin.lt': Schema.optionalKey(Schema.String),
          'isin.lte': Schema.optionalKey(Schema.String),
          listing_date: Schema.optionalKey(Schema.String),
          'listing_date.gt': Schema.optionalKey(Schema.String),
          'listing_date.gte': Schema.optionalKey(Schema.String),
          'listing_date.lt': Schema.optionalKey(Schema.String),
          'listing_date.lte': Schema.optionalKey(Schema.String),
          ipo_status: Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
          ),
          'ipo_status.any_of': Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('listing_date.desc'))),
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
              announced_date: Schema.optionalKey(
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
                  .annotate({ description: 'The date when the IPO event was announced.' }),
              ),
              currency_code: Schema.optionalKey(
                Schema.String.annotate({ description: 'Underlying currency of the security.' }),
              ),
              final_issue_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The price set by the company and its underwriters before the IPO goes live.',
                }),
              ),
              highest_offer_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The highest price within the IPO price range that the company might use to price the shares.',
                }),
              ),
              ipo_status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the IPO.' }),
              ),
              isin: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of issuer.' }),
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
                  .annotate({ description: 'The date when the IPO event was last modified.' }),
              ),
              listing_date: Schema.optionalKey(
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
                  .annotate({ description: 'First trading date for the newly listed entity.' }),
              ),
              lot_size: Schema.optionalKey(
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
                      'The minimum number of shares that an investor may apply for during an IPO.',
                  }),
              ),
              lowest_offer_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                }),
              ),
              max_shares_offered: Schema.optionalKey(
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
                      'The upper limit of the shares that the company is offering to investors.',
                  }),
              ),
              min_shares_offered: Schema.optionalKey(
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
                      'The lower limit of shares that the company is willing to sell in the IPO.',
                  }),
              ),
              primary_exchange: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                }),
              ),
              security_description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A brief description of the security. e.g. Class A Shares',
                }),
              ),
              security_type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The classification of the stock. For example, CS stands for Common Stock.',
                }),
              ),
              shares_outstanding: Schema.optionalKey(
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
                      'The total number of shares that the company has issued and are held by investors.',
                  }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ticker symbol of the IPO event.' }),
              ),
              total_offer_size: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The total amount raised by the company for IPO.',
                }),
              ),
              us_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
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
  getV1ReferenceSecFilings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['10-K', '10-Q']).annotate({ description: 'Filing Type' }),
          ),
          filing_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          period_of_report_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          has_xbrl: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          'entities.company_data.name': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facebook Inc'] }),
          ),
          'entities.company_data.cik': Schema.optionalKey(
            Schema.String.annotate({ description: 'Central Index Key (CIK) Number' }),
          ),
          'entities.company_data.ticker': Schema.optionalKey(
            Schema.String.annotate({ description: 'Ticker' }),
          ),
          'entities.company_data.sic': Schema.optionalKey(
            Schema.String.annotate({ description: 'Standard Industrial Classification (SIC)' }),
          ),
          'filing_date.gte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.gt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.lte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.lt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.gte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.gt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.lte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.lt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'entities.company_data.name.search': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['filing_date', 'period_of_report_date'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('filing_date')))
            .annotate({ jsonSchemaExamples: ['filing_date'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next_url: Schema.optionalKey(Schema.String),
          request_id: Schema.String,
          results: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                acceptance_datetime: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                  }),
                ),
                accession_number: Schema.String.annotate({
                  description: 'Filing Accession Number',
                }),
                entities: Schema.Array(
                  Schema.Struct({
                    company_data: Schema.optionalKey(
                      Schema.Struct({
                        cik: Schema.String.annotate({
                          description: 'Central Index Key (CIK) Number',
                        }),
                        name: Schema.String.annotate({ jsonSchemaExamples: ['Facebook Inc'] }),
                        sic: Schema.String.annotate({
                          description: 'Standard Industrial Classification (SIC)',
                        }),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Ticker' }),
                        ),
                      }),
                    ),
                    relation: Schema.Literal('filer').annotate({
                      description: 'Relationship of this entity to the filing.',
                    }),
                  }).annotate({ description: 'A filing entity (e.g. the document filer).' }),
                ).annotate({
                  description: 'Entities related to the filing (e.g. the document filers).',
                }),
                files_count: Schema.Union([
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
                  .annotate({ description: 'The number of files associated with the filing.' }),
                filing_date: Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
                  description: 'The date when the filing was filed in YYYYMMDD format.',
                  jsonSchemaExamples: ['20210101'],
                }),
                id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
                period_of_report_date: Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate(
                  {
                    description: 'The period of report for the filing in YYYYMMDD format.',
                    jsonSchemaExamples: ['20210101'],
                  },
                ),
                source_url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({
                  description:
                    'The source URL is a link back to the upstream source for this filing\ndocument.',
                  jsonSchemaExamples: [
                    'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                  ],
                }),
                type: Schema.Literals(['10-K', '10-Q']).annotate({ description: 'Filing Type' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(Schema.makeFilter((input) => ['download_url'].every((key) => key in input))),
          ),
          status: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                acceptance_datetime: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                  }),
                ),
                accession_number: Schema.String.annotate({
                  description: 'Filing Accession Number',
                }),
                entities: Schema.Array(
                  Schema.Struct({
                    company_data: Schema.optionalKey(
                      Schema.Struct({
                        cik: Schema.String.annotate({
                          description: 'Central Index Key (CIK) Number',
                        }),
                        name: Schema.String.annotate({ jsonSchemaExamples: ['Facebook Inc'] }),
                        sic: Schema.String.annotate({
                          description: 'Standard Industrial Classification (SIC)',
                        }),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Ticker' }),
                        ),
                      }),
                    ),
                    relation: Schema.Literal('filer').annotate({
                      description: 'Relationship of this entity to the filing.',
                    }),
                  }).annotate({ description: 'A filing entity (e.g. the document filer).' }),
                ).annotate({
                  description: 'Entities related to the filing (e.g. the document filers).',
                }),
                files_count: Schema.Union([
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
                  .annotate({ description: 'The number of files associated with the filing.' }),
                filing_date: Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
                  description: 'The date when the filing was filed in YYYYMMDD format.',
                  jsonSchemaExamples: ['20210101'],
                }),
                id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
                period_of_report_date: Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate(
                  {
                    description: 'The period of report for the filing in YYYYMMDD format.',
                    jsonSchemaExamples: ['20210101'],
                  },
                ),
                source_url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({
                  description:
                    'The source URL is a link back to the upstream source for this filing\ndocument.',
                  jsonSchemaExamples: [
                    'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                  ],
                }),
                type: Schema.Literals(['10-K', '10-Q']).annotate({ description: 'Filing Type' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(Schema.makeFilter((input) => ['download_url'].every((key) => key in input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
          sequence: Schema.optionalKey(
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
              .annotate({ description: 'File Sequence Number' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'sequence.gte': Schema.optionalKey(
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
              .annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.gt': Schema.optionalKey(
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
              .annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.lte': Schema.optionalKey(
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
              .annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.lt': Schema.optionalKey(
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
              .annotate({ description: 'File Sequence Number' }),
          ),
          'filename.gte': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.gt': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.lte': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.lt': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['sequence', 'filename'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('sequence')))
            .annotate({ jsonSchemaExamples: ['sequence'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next_url: Schema.optionalKey(Schema.String),
          request_id: Schema.String,
          results: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'A description for the contents of the file.',
                }),
                filename: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name for the file.' }),
                ),
                id: Schema.String.annotate({
                  description: 'An identifier unique to the filing for this data entry.',
                  jsonSchemaExamples: ['1'],
                }),
                sequence: Schema.Union([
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
                  .annotate({ description: 'File Sequence Number' }),
                size_bytes: Schema.Union([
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
                  .annotate({ description: 'The size of the file in bytes.' }),
                source_url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({
                  description:
                    'The source URL is a link back to the upstream source for this file.',
                }),
                type: Schema.String.annotate({
                  description: 'The type of document contained in the file.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => ['file'].every((key) => key in input)))
              .annotate({
                description:
                  'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
              }),
          ),
          status: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
          file_id: Schema.String.annotate({
            description: 'An identifier unique to the filing for this data entry.',
            jsonSchemaExamples: ['1'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.String.annotate({
              description: 'A description for the contents of the file.',
            }),
            filename: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name for the file.' }),
            ),
            id: Schema.String.annotate({
              description: 'An identifier unique to the filing for this data entry.',
              jsonSchemaExamples: ['1'],
            }),
            sequence: Schema.Union([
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
              .annotate({ description: 'File Sequence Number' }),
            size_bytes: Schema.Union([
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
              .annotate({ description: 'The size of the file in bytes.' }),
            source_url: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({
              description: 'The source URL is a link back to the upstream source for this file.',
            }),
            type: Schema.String.annotate({
              description: 'The type of document contained in the file.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['file'].every((key) => key in input)))
          .annotate({
            description:
              'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RelatedCompaniesTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'A request id assigned by the server.' }),
          ),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ticker: Schema.String.annotate({
                  description: 'A ticker related to the requested ticker.',
                }),
              }).annotate({ description: 'The tickers related to the requested ticker.' }),
            ).annotate({ description: 'An array of results containing the requested data.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: "The status of this request's response." }),
          ),
          ticker: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ticker being queried.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
