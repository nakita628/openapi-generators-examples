import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ConversionFromTo: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        amount: z.number().default(1).exactOptional(),
        precision: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .default(2)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        converted: z.number().meta({ description: 'The result of the conversion.' }),
        from: z.string().meta({ description: 'The "from" currency symbol.' }),
        initialAmount: z.number().meta({ description: 'The amount to convert.' }),
        last: z
          .object({
            ask: z.number().meta({ description: 'The ask price.' }),
            bid: z.number().meta({ description: 'The bid price.' }),
            exchange: z
              .int()
              .meta({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
            timestamp: z.int().meta({ description: 'The Unix millisecond timestamp.' }),
          })
          .meta({
            description: 'Contains the requested quote data for the specified forex currency pair.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
        symbol: z
          .string()
          .meta({ description: 'The symbol pair that was evaluated from the request.' }),
        to: z.string().meta({ description: 'The "to" currency symbol.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricCryptoFromToDate: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        date: z.iso.date(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.string().meta({ description: "The status of this request's response." }),
        z.object({
          day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
          map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
          msLatency: z
            .int()
            .meta({ description: 'The milliseconds of latency for the query results.' }),
          symbol: z
            .string()
            .meta({ description: 'The symbol pair that was evaluated from the request.' }),
          ticks: z.array(
            z.object({
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                }),
              i: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
              p: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
              s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricForexFromToDate: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        date: z.iso.date(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
        z.object({
          day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
          map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
          msLatency: z
            .int()
            .meta({ description: 'The milliseconds of latency for the query results.' }),
          pair: z
            .string()
            .meta({ description: 'The currency pair that was evaluated from the request.' }),
          ticks: z.array(
            z.object({
              a: z.number().meta({ description: 'The ask price.' }),
              b: z.number().meta({ description: 'The bid price.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaCryptoTicker: t.procedure
    .input(
      z.object({
        cryptoTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the EMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaFxTicker: t.procedure
    .input(
      z.object({
        fxTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the EMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaIndicesTicker: t.procedure
    .input(
      z.object({
        indicesTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the EMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaOptionsTicker: t.procedure
    .input(
      z.object({
        optionsTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the EMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaStockTicker: t.procedure
    .input(
      z.object({
        stockTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the EMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdCryptoTicker: t.procedure
    .input(
      z.object({
        cryptoTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        short_window: z.int().default(12).exactOptional(),
        long_window: z.int().default(26).exactOptional(),
        signal_window: z.int().default(9).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  histogram: z
                    .float32()
                    .meta({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    })
                    .exactOptional(),
                  signal: z
                    .float32()
                    .meta({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              })
              .exactOptional(),
          })
          .meta({ description: 'The results of the MACD indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdFxTicker: t.procedure
    .input(
      z.object({
        fxTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        short_window: z.int().default(12).exactOptional(),
        long_window: z.int().default(26).exactOptional(),
        signal_window: z.int().default(9).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  histogram: z
                    .float32()
                    .meta({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    })
                    .exactOptional(),
                  signal: z
                    .float32()
                    .meta({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              })
              .exactOptional(),
          })
          .meta({ description: 'The results of the MACD indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdIndicesTicker: t.procedure
    .input(
      z.object({
        indicesTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        short_window: z.int().default(12).exactOptional(),
        long_window: z.int().default(26).exactOptional(),
        signal_window: z.int().default(9).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  histogram: z
                    .float32()
                    .meta({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    })
                    .exactOptional(),
                  signal: z
                    .float32()
                    .meta({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              })
              .exactOptional(),
          })
          .meta({ description: 'The results of the MACD indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdOptionsTicker: t.procedure
    .input(
      z.object({
        optionsTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        short_window: z.int().default(12).exactOptional(),
        long_window: z.int().default(26).exactOptional(),
        signal_window: z.int().default(9).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  histogram: z
                    .float32()
                    .meta({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    })
                    .exactOptional(),
                  signal: z
                    .float32()
                    .meta({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              })
              .exactOptional(),
          })
          .meta({ description: 'The results of the MACD indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdStockTicker: t.procedure
    .input(
      z.object({
        stockTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        short_window: z.int().default(12).exactOptional(),
        long_window: z.int().default(26).exactOptional(),
        signal_window: z.int().default(9).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  histogram: z
                    .float32()
                    .meta({
                      description:
                        'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                    })
                    .exactOptional(),
                  signal: z
                    .float32()
                    .meta({
                      description:
                        'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
              })
              .exactOptional(),
          })
          .meta({ description: 'The results of the MACD indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiCryptoTicker: t.procedure
    .input(
      z.object({
        cryptoTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        window: z.int().default(14).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the RSI indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiFxTicker: t.procedure
    .input(
      z.object({
        fxTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(14).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the RSI indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiIndicesTicker: t.procedure
    .input(
      z.object({
        indicesTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(14).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the RSI indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiOptionsTicker: t.procedure
    .input(
      z.object({
        optionsTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(14).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the RSI indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiStockTicker: t.procedure
    .input(
      z.object({
        stockTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(14).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the RSI indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaCryptoTicker: t.procedure
    .input(
      z.object({
        cryptoTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the SMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaFxTicker: t.procedure
    .input(
      z.object({
        fxTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the SMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaIndicesTicker: t.procedure
    .input(
      z.object({
        indicesTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the SMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaOptionsTicker: t.procedure
    .input(
      z.object({
        optionsTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the SMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaStockTicker: t.procedure
    .input(
      z.object({
        stockTicker: z.string(),
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.boolean().default(true).exactOptional(),
        window: z.int().default(50).exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.boolean().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().max(5000).default(10).exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        results: z
          .object({
            underlying: z
              .object({
                aggregates: z
                  .array(
                    z.object({
                      c: z
                        .float32()
                        .meta({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                      h: z
                        .float32()
                        .meta({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                      l: z
                        .float32()
                        .meta({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                      n: z
                        .int()
                        .meta({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                      o: z
                        .float32()
                        .meta({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                      otc: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        })
                        .exactOptional(),
                      t: z
                        .float32()
                        .meta({
                          description:
                            'The Unix Msec timestamp for the start of the aggregate window.',
                        }),
                      v: z
                        .float32()
                        .meta({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                      vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                    }),
                  )
                  .meta({
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL which can be used to request the underlying aggregates used in this request.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The underlying aggregates used.' })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The Unix Msec timestamp from the last aggregate used in this calculation.',
                    })
                    .exactOptional(),
                  value: z
                    .float32()
                    .meta({
                      description:
                        'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Timestamp or indicator value.' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the SMA indicator calculation.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastCryptoFromTo: t.procedure
    .input(z.object({ from: z.string(), to: z.string() }))
    .output(
      z.object({
        last: z
          .object({
            conditions: z
              .array(z.int32().meta({ description: 'The condition code.' }))
              .meta({
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              })
              .exactOptional(),
            exchange: z
              .int()
              .meta({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
              }),
            price: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              }),
            size: z.number().meta({ description: 'The size of a trade (also known as volume).' }),
            timestamp: z.int().meta({ description: 'The Unix millisecond timestamp.' }),
          })
          .meta({
            description: 'Contains the requested trade data for the specified cryptocurrency pair.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
        symbol: z
          .string()
          .meta({ description: 'The symbol pair that was evaluated from the request.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastQuoteCurrenciesFromTo: t.procedure
    .input(z.object({ from: z.string(), to: z.string() }))
    .output(
      z.object({
        last: z
          .object({
            ask: z.number().meta({ description: 'The ask price.' }),
            bid: z.number().meta({ description: 'The bid price.' }),
            exchange: z
              .int()
              .meta({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
            timestamp: z.int().meta({ description: 'The Unix millisecond timestamp.' }),
          })
          .meta({
            description: 'Contains the requested quote data for the specified forex currency pair.',
          })
          .exactOptional(),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
        symbol: z
          .string()
          .meta({ description: 'The symbol pair that was evaluated from the request.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusNow: t.procedure
    .output(
      z.object({
        afterHours: z
          .boolean()
          .meta({ description: 'Whether or not the market is in post-market hours.' })
          .exactOptional(),
        currencies: z
          .object({
            crypto: z
              .string()
              .meta({ description: 'The status of the crypto market.' })
              .exactOptional(),
            fx: z.string().meta({ description: 'The status of the forex market.' }).exactOptional(),
          })
          .meta({ description: 'Contains the status of various currency markets.' })
          .exactOptional(),
        earlyHours: z
          .boolean()
          .meta({ description: 'Whether or not the market is in pre-market hours.' })
          .exactOptional(),
        exchanges: z
          .object({
            nasdaq: z
              .string()
              .meta({ description: 'The status of the Nasdaq market.' })
              .exactOptional(),
            nyse: z
              .string()
              .meta({ description: 'The status of the NYSE market.' })
              .exactOptional(),
            otc: z.string().meta({ description: 'The status of the OTC market.' }).exactOptional(),
          })
          .meta({
            description:
              'Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).',
          })
          .exactOptional(),
        indicesGroups: z
          .object({
            cccy: z
              .string()
              .meta({
                description:
                  'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
              })
              .exactOptional(),
            cgi: z
              .string()
              .meta({ description: 'The status of Cboe Global Indices ("CGI") trading hours.' })
              .exactOptional(),
            dow_jones: z
              .string()
              .meta({ description: 'The status of Dow Jones indices trading hours' })
              .exactOptional(),
            ftse_russell: z
              .string()
              .meta({
                description:
                  'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
              })
              .exactOptional(),
            msci: z
              .string()
              .meta({
                description:
                  'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
              })
              .exactOptional(),
            mstar: z
              .string()
              .meta({ description: 'The status of Morningstar ("MSTAR") indices trading hours.' })
              .exactOptional(),
            mstarc: z
              .string()
              .meta({
                description: 'The status of Morningstar Customer ("MSTARC") indices trading hours.',
              })
              .exactOptional(),
            nasdaq: z
              .string()
              .meta({
                description:
                  'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
              })
              .exactOptional(),
            s_and_p: z
              .string()
              .meta({
                description: 'The status of Standard & Poor\'s ("S&P") indices trading hours.',
              })
              .exactOptional(),
            societe_generale: z
              .string()
              .meta({ description: 'The status of Societe Generale indices trading hours.' })
              .exactOptional(),
          })
          .meta({
            description: 'Contains the status of various index groups (e.g., MSCI, FTSE Russell).',
          })
          .exactOptional(),
        market: z
          .string()
          .meta({ description: 'The status of the market as a whole.' })
          .exactOptional(),
        overnight: z
          .boolean()
          .meta({
            description: 'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
          })
          .exactOptional(),
        serverTime: z
          .string()
          .meta({
            description:
              'The current time of the server, returned as a date-time in RFC3339 format.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusUpcoming: t.procedure
    .output(
      z.array(
        z.object({
          close: z
            .string()
            .meta({ description: "The market close time on the holiday (if it's not closed)." })
            .exactOptional(),
          date: z.string().meta({ description: 'The date of the holiday.' }).exactOptional(),
          exchange: z
            .string()
            .meta({ description: 'Which market the record is for.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the holiday.' }).exactOptional(),
          open: z
            .string()
            .meta({ description: "The market open time on the holiday (if it's not closed)." })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'The status of the market on the holiday.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseCryptoFromToDate: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        date: z.iso.date(),
        adjusted: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        close: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        closingTrades: z
          .array(
            z.object({
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                }),
              i: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
              p: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
              s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                }),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' }),
        day: z.iso.date().meta({ description: 'The date requested.' }),
        isUTC: z
          .boolean()
          .meta({ description: 'Whether or not the timestamps are in UTC timezone.' }),
        open: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        openTrades: z
          .array(
            z.object({
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                }),
              i: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
              p: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
              s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                }),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' }),
        symbol: z
          .string()
          .meta({ description: 'The symbol pair that was evaluated from the request.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseIndicesTickerDate: t.procedure
    .input(z.object({ indicesTicker: z.string(), date: z.string() }))
    .output(
      z.object({
        afterHours: z
          .number()
          .meta({ description: 'The close value of the ticker symbol in after hours trading.' })
          .exactOptional(),
        close: z
          .number()
          .meta({ description: 'The close value for the symbol in the given time period.' }),
        from: z.iso.date().meta({ description: 'The requested date.' }),
        high: z
          .number()
          .meta({ description: 'The highest value for the symbol in the given time period.' }),
        low: z
          .number()
          .meta({ description: 'The lowest value for the symbol in the given time period.' }),
        open: z
          .number()
          .meta({ description: 'The open value for the symbol in the given time period.' }),
        preMarket: z
          .number()
          .meta({ description: 'The open value of the ticker symbol in pre-market trading.' })
          .exactOptional(),
        status: z.string().meta({ description: "The status of this request's response." }),
        symbol: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseOptionsTickerDate: t.procedure
    .input(
      z.object({
        optionsTicker: z.string(),
        date: z.iso.date(),
        adjusted: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        afterHours: z
          .number()
          .meta({ description: 'The close price of the ticker symbol in after hours trading.' })
          .exactOptional(),
        close: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        from: z.iso.date().meta({ description: 'The requested date.' }),
        high: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        low: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        open: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        otc: z
          .boolean()
          .meta({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          })
          .exactOptional(),
        preMarket: z
          .number()
          .meta({ description: 'The open price of the ticker symbol in pre-market trading.' })
          .exactOptional(),
        status: z.string().meta({ description: "The status of this request's response." }),
        symbol: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
        volume: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseStocksTickerDate: t.procedure
    .input(
      z.object({
        stocksTicker: z.string(),
        date: z.iso.date(),
        adjusted: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        afterHours: z
          .number()
          .meta({ description: 'The close price of the ticker symbol in after hours trading.' })
          .exactOptional(),
        close: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        from: z.iso.date().meta({ description: 'The requested date.' }),
        high: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        low: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        open: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        otc: z
          .boolean()
          .meta({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          })
          .exactOptional(),
        preMarket: z
          .number()
          .meta({ description: 'The open price of the ticker symbol in pre-market trading.' })
          .exactOptional(),
        status: z.string().meta({ description: "The status of this request's response." }),
        symbol: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
        volume: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceIpos: t.procedure
    .input(
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        us_code: z.string().exactOptional(),
        'us_code.any_of': z.string().exactOptional(),
        'us_code.gt': z.string().exactOptional(),
        'us_code.gte': z.string().exactOptional(),
        'us_code.lt': z.string().exactOptional(),
        'us_code.lte': z.string().exactOptional(),
        isin: z.string().exactOptional(),
        'isin.any_of': z.string().exactOptional(),
        'isin.gt': z.string().exactOptional(),
        'isin.gte': z.string().exactOptional(),
        'isin.lt': z.string().exactOptional(),
        'isin.lte': z.string().exactOptional(),
        listing_date: z.string().exactOptional(),
        'listing_date.gt': z.string().exactOptional(),
        'listing_date.gte': z.string().exactOptional(),
        'listing_date.lt': z.string().exactOptional(),
        'listing_date.lte': z.string().exactOptional(),
        ipo_status: z
          .enum([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ])
          .exactOptional(),
        'ipo_status.any_of': z
          .enum([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ])
          .exactOptional(),
        limit: z.int().min(1).max(1000).default(10).exactOptional(),
        sort: z.string().default('listing_date.desc').exactOptional(),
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
              announced_date: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The date when the IPO event was announced.' })
                .exactOptional(),
              currency_code: z
                .string()
                .meta({ description: 'Underlying currency of the security.' })
                .exactOptional(),
              final_issue_price: z
                .number()
                .meta({
                  description:
                    'The price set by the company and its underwriters before the IPO goes live.',
                })
                .exactOptional(),
              highest_offer_price: z
                .number()
                .meta({
                  description:
                    'The highest price within the IPO price range that the company might use to price the shares.',
                })
                .exactOptional(),
              ipo_status: z
                .string()
                .meta({ description: 'The status of the IPO.' })
                .exactOptional(),
              isin: z
                .string()
                .meta({
                  description:
                    'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                })
                .exactOptional(),
              issuer_name: z.string().meta({ description: 'Name of issuer.' }).exactOptional(),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The date when the IPO event was last modified.' })
                .exactOptional(),
              listing_date: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'First trading date for the newly listed entity.' })
                .exactOptional(),
              lot_size: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The minimum number of shares that an investor may apply for during an IPO.',
                })
                .exactOptional(),
              lowest_offer_price: z
                .number()
                .meta({
                  description:
                    'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                })
                .exactOptional(),
              max_shares_offered: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The upper limit of the shares that the company is offering to investors.',
                })
                .exactOptional(),
              min_shares_offered: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The lower limit of shares that the company is willing to sell in the IPO.',
                })
                .exactOptional(),
              primary_exchange: z
                .string()
                .meta({
                  description:
                    'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                })
                .exactOptional(),
              security_description: z
                .string()
                .meta({ description: 'A brief description of the security. e.g. Class A Shares' })
                .exactOptional(),
              security_type: z
                .string()
                .meta({
                  description:
                    'The classification of the stock. For example, CS stands for Common Stock.',
                })
                .exactOptional(),
              shares_outstanding: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The total number of shares that the company has issued and are held by investors.',
                })
                .exactOptional(),
              ticker: z
                .string()
                .meta({ description: 'The ticker symbol of the IPO event.' })
                .exactOptional(),
              total_offer_size: z
                .number()
                .meta({ description: 'The total amount raised by the company for IPO.' })
                .exactOptional(),
              us_code: z
                .string()
                .meta({
                  description:
                    'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The results for this request.' }),
        status: z.literal('OK').meta({ description: "The status of this request's response." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilings: t.procedure
    .input(
      z.object({
        type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }).exactOptional(),
        filing_date: z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        period_of_report_date: z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        has_xbrl: z.boolean().nullable().exactOptional(),
        'entities.company_data.name': z
          .string()
          .meta({ examples: ['Facebook Inc'] })
          .exactOptional(),
        'entities.company_data.cik': z
          .string()
          .meta({ description: 'Central Index Key (CIK) Number' })
          .exactOptional(),
        'entities.company_data.ticker': z.string().meta({ description: 'Ticker' }).exactOptional(),
        'entities.company_data.sic': z
          .string()
          .meta({ description: 'Standard Industrial Classification (SIC)' })
          .exactOptional(),
        'filing_date.gte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'filing_date.gt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'filing_date.lte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'filing_date.lt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.gte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.gt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.lte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.lt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'entities.company_data.name.search': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['filing_date', 'period_of_report_date'])
          .default('filing_date')
          .meta({ examples: ['filing_date'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next_url: z.string().exactOptional(),
        request_id: z.string(),
        results: z.array(
          z
            .looseObject({
              acceptance_datetime: z
                .string()
                .meta({
                  description:
                    'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                })
                .exactOptional(),
              accession_number: z.string().meta({ description: 'Filing Accession Number' }),
              entities: z
                .array(
                  z
                    .object({
                      company_data: z
                        .object({
                          cik: z.string().meta({ description: 'Central Index Key (CIK) Number' }),
                          name: z.string().meta({ examples: ['Facebook Inc'] }),
                          sic: z
                            .string()
                            .meta({ description: 'Standard Industrial Classification (SIC)' }),
                          ticker: z.string().meta({ description: 'Ticker' }).exactOptional(),
                        })
                        .exactOptional(),
                      relation: z
                        .literal('filer')
                        .meta({ description: 'Relationship of this entity to the filing.' }),
                    })
                    .meta({ description: 'A filing entity (e.g. the document filer).' }),
                )
                .meta({
                  description: 'Entities related to the filing (e.g. the document filers).',
                }),
              files_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of files associated with the filing.' }),
              filing_date: z
                .string()
                .regex(/^[0-9]{8}$/)
                .meta({
                  description: 'The date when the filing was filed in YYYYMMDD format.',
                  examples: ['20210101'],
                }),
              id: z.string().meta({ description: 'Unique identifier for the filing.' }),
              period_of_report_date: z
                .string()
                .regex(/^[0-9]{8}$/)
                .meta({
                  description: 'The period of report for the filing in YYYYMMDD format.',
                  examples: ['20210101'],
                }),
              source_url: z
                .url()
                .meta({
                  description:
                    'The source URL is a link back to the upstream source for this filing\ndocument.',
                  examples: [
                    'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                  ],
                }),
              type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }),
            })
            .refine((val) => ['download_url'].every((key) => key in val)),
        ),
        status: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingId: t.procedure
    .input(
      z.object({
        filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
      }),
    )
    .output(
      z.object({
        results: z
          .looseObject({
            acceptance_datetime: z
              .string()
              .meta({
                description:
                  'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
              })
              .exactOptional(),
            accession_number: z.string().meta({ description: 'Filing Accession Number' }),
            entities: z
              .array(
                z
                  .object({
                    company_data: z
                      .object({
                        cik: z.string().meta({ description: 'Central Index Key (CIK) Number' }),
                        name: z.string().meta({ examples: ['Facebook Inc'] }),
                        sic: z
                          .string()
                          .meta({ description: 'Standard Industrial Classification (SIC)' }),
                        ticker: z.string().meta({ description: 'Ticker' }).exactOptional(),
                      })
                      .exactOptional(),
                    relation: z
                      .literal('filer')
                      .meta({ description: 'Relationship of this entity to the filing.' }),
                  })
                  .meta({ description: 'A filing entity (e.g. the document filer).' }),
              )
              .meta({ description: 'Entities related to the filing (e.g. the document filers).' }),
            files_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of files associated with the filing.' }),
            filing_date: z
              .string()
              .regex(/^[0-9]{8}$/)
              .meta({
                description: 'The date when the filing was filed in YYYYMMDD format.',
                examples: ['20210101'],
              }),
            id: z.string().meta({ description: 'Unique identifier for the filing.' }),
            period_of_report_date: z
              .string()
              .regex(/^[0-9]{8}$/)
              .meta({
                description: 'The period of report for the filing in YYYYMMDD format.',
                examples: ['20210101'],
              }),
            source_url: z
              .url()
              .meta({
                description:
                  'The source URL is a link back to the upstream source for this filing\ndocument.',
                examples: [
                  'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                ],
              }),
            type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }),
          })
          .refine((val) => ['download_url'].every((key) => key in val))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFiles: t.procedure
    .input(
      z.object({
        filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
        sequence: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'sequence.gte': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'sequence.gt': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'sequence.lte': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'sequence.lt': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'filename.gte': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'filename.gt': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'filename.lte': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'filename.lt': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['sequence', 'filename'])
          .default('sequence')
          .meta({ examples: ['sequence'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next_url: z.string().exactOptional(),
        request_id: z.string(),
        results: z.array(
          z
            .looseObject({
              description: z
                .string()
                .meta({ description: 'A description for the contents of the file.' }),
              filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'An identifier unique to the filing for this data entry.',
                  examples: ['1'],
                }),
              sequence: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'File Sequence Number' }),
              size_bytes: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The size of the file in bytes.' }),
              source_url: z
                .url()
                .meta({
                  description:
                    'The source URL is a link back to the upstream source for this file.',
                }),
              type: z.string().meta({ description: 'The type of document contained in the file.' }),
            })
            .refine((val) => ['file'].every((key) => key in val))
            .meta({
              description:
                'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
            }),
        ),
        status: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFilesFileId: t.procedure
    .input(
      z.object({
        filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
        file_id: z
          .string()
          .meta({
            description: 'An identifier unique to the filing for this data entry.',
            examples: ['1'],
          }),
      }),
    )
    .output(
      z
        .looseObject({
          description: z
            .string()
            .meta({ description: 'A description for the contents of the file.' }),
          filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
          id: z
            .string()
            .meta({
              description: 'An identifier unique to the filing for this data entry.',
              examples: ['1'],
            }),
          sequence: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'File Sequence Number' }),
          size_bytes: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size of the file in bytes.' }),
          source_url: z
            .url()
            .meta({
              description: 'The source URL is a link back to the upstream source for this file.',
            }),
          type: z.string().meta({ description: 'The type of document contained in the file.' }),
        })
        .refine((val) => ['file'].every((key) => key in val))
        .meta({
          description:
            'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RelatedCompaniesTicker: t.procedure
    .input(z.object({ ticker: z.string() }))
    .output(
      z.object({
        request_id: z
          .string()
          .meta({ description: 'A request id assigned by the server.' })
          .exactOptional(),
        results: z
          .array(
            z
              .object({
                ticker: z
                  .string()
                  .meta({ description: 'A ticker related to the requested ticker.' }),
              })
              .meta({ description: 'The tickers related to the requested ticker.' }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: "The status of this request's response." })
          .exactOptional(),
        ticker: z.string().meta({ description: 'The ticker being queried.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
