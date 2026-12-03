import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1ConversionFromTo = os
  .route({
    method: 'GET',
    path: '/v1/conversion/{from}/{to}',
    tags: ['fx:conversion'],
    summary: 'Real-time Currency Conversion',
    description:
      'Get currency conversions using the latest market conversion rates. Note than you can convert in both directions. For example USD to CAD or CAD to USD.',
    successDescription:
      'The last tick for this currency pair, plus the converted amount for the requested amount.',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'precision?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    }),
  )
  .output(
    type({
      converted: type('number').describe('The result of the conversion.'),
      from: type('string').describe('The "from" currency symbol.'),
      initialAmount: type('number').describe('The amount to convert.'),
      'last?': type({
        ask: type('number').describe('The ask price.'),
        bid: type('number').describe('The bid price.'),
        exchange: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
      }).describe('Contains the requested quote data for the specified forex currency pair.'),
      request_id: type('string').describe('A request id assigned by the server.'),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      to: type('string').describe('The "to" currency symbol.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HistoricCryptoFromToDate = os
  .route({
    method: 'GET',
    path: '/v1/historic/crypto/{from}/{to}/{date}',
    tags: ['crypto:trades'],
    summary: 'Historic Crypto Trades',
    description: 'Get historic trade ticks for a cryptocurrency pair.\n',
    successDescription: 'An array of crypto trade ticks.',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(type('string').describe("The status of this request's response.")).and(
      type({
        day: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date that was evaluated from the request.'),
        map: type({}).describe('A map for shortened result keys.'),
        msLatency: type('number.integer').describe(
          'The milliseconds of latency for the query results.',
        ),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
        ticks: type(
          type({
            c: type(type('number.integer').describe('The condition code.'))
              .array()
              .describe(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            i: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
            p: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
            s: type('number').describe('The size of a trade (also known as volume).\n'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            x: type('number.integer').describe(
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            ),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HistoricForexFromToDate = os
  .route({
    method: 'GET',
    path: '/v1/historic/forex/{from}/{to}/{date}',
    tags: ['fx:trades'],
    summary: 'Historic Forex Ticks',
    description: 'Get historic ticks for a forex currency pair.\n',
    successDescription: 'An array of forex ticks',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(type({ status: type('string').describe("The status of this request's response.") })).and(
      type({
        day: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date that was evaluated from the request.'),
        map: type({}).describe('A map for shortened result keys.'),
        msLatency: type('number.integer').describe(
          'The milliseconds of latency for the query results.',
        ),
        pair: type('string').describe('The currency pair that was evaluated from the request.'),
        ticks: type(
          type({
            a: type('number').describe('The ask price.'),
            b: type('number').describe('The bid price.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            x: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsEmaCryptoTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/ema/{cryptoTicker}',
    tags: ['crypto:aggregates'],
    summary: 'Exponential Moving Average (EMA)',
    description:
      'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
    successDescription: 'Exponential Moving Average (EMA) data for each period.',
  })
  .input(
    type({
      cryptoTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsEmaFxTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/ema/{fxTicker}',
    tags: ['fx:aggregates'],
    summary: 'Exponential Moving Average (EMA)',
    description:
      'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
    successDescription: 'Exponential Moving Average (EMA) data for each period.',
  })
  .input(
    type({
      fxTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsEmaIndicesTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/ema/{indicesTicker}',
    tags: ['indices:aggregates'],
    summary: 'Exponential Moving Average (EMA)',
    description:
      'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
    successDescription: 'Exponential Moving Average (EMA) data for each period.',
  })
  .input(
    type({
      indicesTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsEmaOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/ema/{optionsTicker}',
    tags: ['options:aggregates'],
    summary: 'Exponential Moving Average (EMA)',
    description:
      'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
    successDescription: 'Exponential Moving Average (EMA) data for each period.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsEmaStockTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/ema/{stockTicker}',
    tags: ['stocks:aggregates'],
    summary: 'Exponential Moving Average (EMA)',
    description:
      'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
    successDescription: 'Exponential Moving Average (EMA) data for each period.',
  })
  .input(
    type({
      stockTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsMacdCryptoTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/macd/{cryptoTicker}',
    tags: ['crypto:aggregates'],
    summary: 'Moving Average Convergence/Divergence (MACD)',
    description:
      'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
    successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
  })
  .input(
    type({
      cryptoTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsMacdFxTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/macd/{fxTicker}',
    tags: ['fx:aggregates'],
    summary: 'Moving Average Convergence/Divergence (MACD)',
    description:
      'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
    successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
  })
  .input(
    type({
      fxTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsMacdIndicesTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/macd/{indicesTicker}',
    tags: ['indices:aggregates'],
    summary: 'Moving Average Convergence/Divergence (MACD)',
    description:
      'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
    successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
  })
  .input(
    type({
      indicesTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsMacdOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/macd/{optionsTicker}',
    tags: ['options:aggregates'],
    summary: 'Moving Average Convergence/Divergence (MACD)',
    description:
      'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
    successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsMacdStockTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/macd/{stockTicker}',
    tags: ['stocks:aggregates'],
    summary: 'Moving Average Convergence/Divergence (MACD)',
    description:
      'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
    successDescription: 'Moving Average Convergence/Divergence (MACD) data for each period.',
  })
  .input(
    type({
      stockTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsRsiCryptoTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/rsi/{cryptoTicker}',
    tags: ['crypto:aggregates'],
    summary: 'Relative Strength Index (RSI)',
    description:
      'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
    successDescription: 'Relative strength index data for each period.',
  })
  .input(
    type({
      cryptoTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsRsiFxTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/rsi/{fxTicker}',
    tags: ['fx:aggregates'],
    summary: 'Relative Strength Index (RSI)',
    description:
      'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
    successDescription: 'Relative strength index data for each period.',
  })
  .input(
    type({
      fxTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsRsiIndicesTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/rsi/{indicesTicker}',
    tags: ['indices:aggregates'],
    summary: 'Relative Strength Index (RSI)',
    description:
      'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
    successDescription: 'Relative Strength Index (RSI) data for each period.',
  })
  .input(
    type({
      indicesTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsRsiOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/rsi/{optionsTicker}',
    tags: ['options:aggregates'],
    summary: 'Relative Strength Index (RSI)',
    description:
      'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
    successDescription: 'Relative Strength Index (RSI) data for each period.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsRsiStockTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/rsi/{stockTicker}',
    tags: ['stocks:aggregates'],
    summary: 'Relative Strength Index (RSI)',
    description:
      'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
    successDescription: 'Relative strength Index data for each period.',
  })
  .input(
    type({
      stockTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsSmaCryptoTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/sma/{cryptoTicker}',
    tags: ['crypto:aggregates'],
    summary: 'Simple Moving Average (SMA)',
    description: 'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
    successDescription: 'Simple Moving Average (SMA) data for each period.',
  })
  .input(
    type({
      cryptoTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsSmaFxTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/sma/{fxTicker}',
    tags: ['fx:aggregates'],
    summary: 'Simple Moving Average (SMA)',
    description: 'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
    successDescription: 'Simple Moving Average (SMA) data for each period.',
  })
  .input(
    type({
      fxTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsSmaIndicesTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/sma/{indicesTicker}',
    tags: ['indices:aggregates'],
    summary: 'Simple Moving Average (SMA)',
    description: 'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
    successDescription: 'Simple Moving Average (SMA) data for each period.',
  })
  .input(
    type({
      indicesTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsSmaOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/sma/{optionsTicker}',
    tags: ['options:aggregates'],
    summary: 'Simple Moving Average (SMA)',
    description: 'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
    successDescription: 'Simple Moving Average (SMA) data for each period.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IndicatorsSmaStockTicker = os
  .route({
    method: 'GET',
    path: '/v1/indicators/sma/{stockTicker}',
    tags: ['stocks:aggregates'],
    summary: 'Simple Moving Average (SMA)',
    description: 'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
    successDescription: 'Simple Moving Average (SMA) data for each period.',
  })
  .input(
    type({
      stockTicker: type('string'),
      'timestamp?': type('string'),
      'timespan?': type("'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': type("'open' | 'high' | 'low' | 'close'"),
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': type('string'),
      'timestamp.gt?': type('string'),
      'timestamp.lte?': type('string'),
      'timestamp.lt?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LastCryptoFromTo = os
  .route({
    method: 'GET',
    path: '/v1/last/crypto/{from}/{to}',
    tags: ['crypto:last:trade'],
    summary: 'Last Trade for a Crypto Pair',
    description: 'Get the last trade tick for a cryptocurrency pair.',
    successDescription: 'The last tick for this currency pair.',
  })
  .input(type({ from: type('string'), to: type('string') }))
  .output(
    type({
      'last?': type({
        'conditions?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          ),
        exchange: type('number.integer').describe(
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
        ),
        price: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        ),
        size: type('number').describe('The size of a trade (also known as volume).'),
        timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
      }).describe('Contains the requested trade data for the specified cryptocurrency pair.'),
      request_id: type('string').describe('A request id assigned by the server.'),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LastQuoteCurrenciesFromTo = os
  .route({
    method: 'GET',
    path: '/v1/last_quote/currencies/{from}/{to}',
    tags: ['fx:last:quote'],
    summary: 'Last Quote for a Currency Pair',
    description: 'Get the last quote tick for a forex currency pair.',
    successDescription: 'The last quote tick for this currency pair.',
  })
  .input(type({ from: type('string'), to: type('string') }))
  .output(
    type({
      'last?': type({
        ask: type('number').describe('The ask price.'),
        bid: type('number').describe('The bid price.'),
        exchange: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
      }).describe('Contains the requested quote data for the specified forex currency pair.'),
      request_id: type('string').describe('A request id assigned by the server.'),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MarketstatusNow = os
  .route({
    method: 'GET',
    path: '/v1/marketstatus/now',
    tags: ['reference:stocks:market'],
    summary: 'Market Status',
    description: 'Get the current trading status of the exchanges and overall financial markets.',
  })
  .output(
    type({
      'afterHours?': type('boolean').describe('Whether or not the market is in post-market hours.'),
      'currencies?': type({
        'crypto?': type('string').describe('The status of the crypto market.'),
        'fx?': type('string').describe('The status of the forex market.'),
      }).describe('Contains the status of various currency markets.'),
      'earlyHours?': type('boolean').describe('Whether or not the market is in pre-market hours.'),
      'exchanges?': type({
        'nasdaq?': type('string').describe('The status of the Nasdaq market.'),
        'nyse?': type('string').describe('The status of the NYSE market.'),
        'otc?': type('string').describe('The status of the OTC market.'),
      }).describe('Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).'),
      'indicesGroups?': type({
        'cccy?': type('string').describe(
          'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
        ),
        'cgi?': type('string').describe('The status of Cboe Global Indices ("CGI") trading hours.'),
        'dow_jones?': type('string').describe('The status of Dow Jones indices trading hours'),
        'ftse_russell?': type('string').describe(
          'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
        ),
        'msci?': type('string').describe(
          'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
        ),
        'mstar?': type('string').describe(
          'The status of Morningstar ("MSTAR") indices trading hours.',
        ),
        'mstarc?': type('string').describe(
          'The status of Morningstar Customer ("MSTARC") indices trading hours.',
        ),
        'nasdaq?': type('string').describe(
          'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
        ),
        's_and_p?': type('string').describe(
          'The status of Standard & Poor\'s ("S&P") indices trading hours.',
        ),
        'societe_generale?': type('string').describe(
          'The status of Societe Generale indices trading hours.',
        ),
      }).describe('Contains the status of various index groups (e.g., MSCI, FTSE Russell).'),
      'market?': type('string').describe('The status of the market as a whole.'),
      'overnight?': type('boolean').describe(
        'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
      ),
      'serverTime?': type('string').describe(
        'The current time of the server, returned as a date-time in RFC3339 format.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MarketstatusUpcoming = os
  .route({
    method: 'GET',
    path: '/v1/marketstatus/upcoming',
    tags: ['reference:stocks:market'],
    summary: 'Market Holidays',
    description: 'Get upcoming market holidays and their open/close times.',
  })
  .output(
    type(
      type({
        'close?': type('string').describe(
          "The market close time on the holiday (if it's not closed).",
        ),
        'date?': type('string').describe('The date of the holiday.'),
        'exchange?': type('string').describe('Which market the record is for.'),
        'name?': type('string').describe('The name of the holiday.'),
        'open?': type('string').describe(
          "The market open time on the holiday (if it's not closed).",
        ),
        'status?': type('string').describe('The status of the market on the holiday.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OpenCloseCryptoFromToDate = os
  .route({
    method: 'GET',
    path: '/v1/open-close/crypto/{from}/{to}/{date}',
    tags: ['crypto:open-close'],
    summary: 'Daily Open/Close',
    description: 'Get the open, close prices of a cryptocurrency symbol on a certain day.\n',
    successDescription: 'The open/close of this symbol.',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      close: type('number').describe('The close price for the symbol in the given time period.'),
      closingTrades: type(
        type({
          c: type(type('number.integer').describe('The condition code.'))
            .array()
            .describe(
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            ),
          i: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          ),
          p: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          ),
          s: type('number').describe('The size of a trade (also known as volume).\n'),
          t: type('number.integer').describe(
            'The Unix millisecond timestamp for the start of the aggregate window.',
          ),
          x: type('number.integer').describe(
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      day: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The date requested.'),
      isUTC: type('boolean').describe('Whether or not the timestamps are in UTC timezone.'),
      open: type('number').describe('The open price for the symbol in the given time period.'),
      openTrades: type(
        type({
          c: type(type('number.integer').describe('The condition code.'))
            .array()
            .describe(
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            ),
          i: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          ),
          p: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          ),
          s: type('number').describe('The size of a trade (also known as volume).\n'),
          t: type('number.integer').describe(
            'The Unix millisecond timestamp for the start of the aggregate window.',
          ),
          x: type('number.integer').describe(
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OpenCloseIndicesTickerDate = os
  .route({
    method: 'GET',
    path: '/v1/open-close/{indicesTicker}/{date}',
    tags: ['stocks:open-close'],
    summary: 'Daily Open/Close',
    description: 'Get the open, close and afterhours values of a index symbol on a certain date.\n',
    successDescription: 'The open/close of this stock symbol.',
  })
  .input(type({ indicesTicker: type('string'), date: type('string') }))
  .output(
    type({
      'afterHours?': type('number').describe(
        'The close value of the ticker symbol in after hours trading.',
      ),
      close: type('number').describe('The close value for the symbol in the given time period.'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The requested date.'),
      high: type('number').describe('The highest value for the symbol in the given time period.'),
      low: type('number').describe('The lowest value for the symbol in the given time period.'),
      open: type('number').describe('The open value for the symbol in the given time period.'),
      'preMarket?': type('number').describe(
        'The open value of the ticker symbol in pre-market trading.',
      ),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The exchange symbol that this item is traded under.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OpenCloseOptionsTickerDate = os
  .route({
    method: 'GET',
    path: '/v1/open-close/{optionsTicker}/{date}',
    tags: ['options:open-close'],
    summary: 'Daily Open/Close',
    description:
      'Get the open, close and afterhours prices of an options contract on a certain date.\n',
    successDescription: 'The open/close of this stock symbol.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'afterHours?': type('number').describe(
        'The close price of the ticker symbol in after hours trading.',
      ),
      close: type('number').describe('The close price for the symbol in the given time period.'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The requested date.'),
      high: type('number').describe('The highest price for the symbol in the given time period.'),
      low: type('number').describe('The lowest price for the symbol in the given time period.'),
      open: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      'preMarket?': type('number').describe(
        'The open price of the ticker symbol in pre-market trading.',
      ),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The exchange symbol that this item is traded under.'),
      volume: type('number').describe('The trading volume of the symbol in the given time period.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OpenCloseStocksTickerDate = os
  .route({
    method: 'GET',
    path: '/v1/open-close/{stocksTicker}/{date}',
    tags: ['stocks:open-close'],
    summary: 'Daily Open/Close',
    description: 'Get the open, close and afterhours prices of a stock symbol on a certain date.\n',
    successDescription: 'The open/close of this stock symbol.',
  })
  .input(
    type({
      stocksTicker: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'afterHours?': type('number').describe(
        'The close price of the ticker symbol in after hours trading.',
      ),
      close: type('number').describe('The close price for the symbol in the given time period.'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The requested date.'),
      high: type('number').describe('The highest price for the symbol in the given time period.'),
      low: type('number').describe('The lowest price for the symbol in the given time period.'),
      open: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      'preMarket?': type('number').describe(
        'The open price of the ticker symbol in pre-market trading.',
      ),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The exchange symbol that this item is traded under.'),
      volume: type('number').describe('The trading volume of the symbol in the given time period.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReferenceIpos = os
  .route({
    method: 'GET',
    path: '/v1/reference/ipos',
    tags: ['us_stocks_reference'],
    description:
      'Contains comprehensive data about Initial Public Offerings (IPOs) and direct listings for US stocks, tracking both historical and pending offerings with detailed pricing, share, and timing information.',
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
      'us_code?': type('string'),
      'us_code.any_of?': type('string'),
      'us_code.gt?': type('string'),
      'us_code.gte?': type('string'),
      'us_code.lt?': type('string'),
      'us_code.lte?': type('string'),
      'isin?': type('string'),
      'isin.any_of?': type('string'),
      'isin.gt?': type('string'),
      'isin.gte?': type('string'),
      'isin.lt?': type('string'),
      'isin.lte?': type('string'),
      'listing_date?': type('string'),
      'listing_date.gt?': type('string'),
      'listing_date.gte?': type('string'),
      'listing_date.lt?': type('string'),
      'listing_date.lte?': type('string'),
      'ipo_status?': type(
        "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
      ),
      'ipo_status.any_of?': type(
        "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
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
          'announced_date?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The date when the IPO event was announced.'),
          'currency_code?': type('string').describe('Underlying currency of the security.'),
          'final_issue_price?': type('number').describe(
            'The price set by the company and its underwriters before the IPO goes live.',
          ),
          'highest_offer_price?': type('number').describe(
            'The highest price within the IPO price range that the company might use to price the shares.',
          ),
          'ipo_status?': type('string').describe('The status of the IPO.'),
          'isin?': type('string').describe(
            'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
          ),
          'issuer_name?': type('string').describe('Name of issuer.'),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The date when the IPO event was last modified.'),
          'listing_date?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('First trading date for the newly listed entity.'),
          'lot_size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The minimum number of shares that an investor may apply for during an IPO.'),
          'lowest_offer_price?': type('number').describe(
            'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
          ),
          'max_shares_offered?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The upper limit of the shares that the company is offering to investors.'),
          'min_shares_offered?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The lower limit of shares that the company is willing to sell in the IPO.'),
          'primary_exchange?': type('string').describe(
            'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
          ),
          'security_description?': type('string').describe(
            'A brief description of the security. e.g. Class A Shares',
          ),
          'security_type?': type('string').describe(
            'The classification of the stock. For example, CS stands for Common Stock.',
          ),
          'shares_outstanding?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total number of shares that the company has issued and are held by investors.',
            ),
          'ticker?': type('string').describe('The ticker symbol of the IPO event.'),
          'total_offer_size?': type('number').describe(
            'The total amount raised by the company for IPO.',
          ),
          'us_code?': type('string').describe(
            'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReferenceSecFilings = os
  .route({
    method: 'GET',
    path: '/v1/reference/sec/filings',
    tags: ['reference:sec:filings'],
    summary: 'SEC Filings',
    description: 'List filings',
    successDescription: 'FIXME',
  })
  .input(
    type({
      'type?': type("'10-K' | '10-Q'").describe('Filing Type'),
      'filing_date?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'period_of_report_date?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'has_xbrl?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
      'entities.company_data.name?': type('string'),
      'entities.company_data.cik?': type('string').describe('Central Index Key (CIK) Number'),
      'entities.company_data.ticker?': type('string').describe('Ticker'),
      'entities.company_data.sic?': type('string').describe(
        'Standard Industrial Classification (SIC)',
      ),
      'filing_date.gte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'filing_date.gt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'filing_date.lte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'filing_date.lt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'period_of_report_date.gte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'period_of_report_date.gt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'period_of_report_date.lte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'period_of_report_date.lt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'entities.company_data.name.search?': type('string'),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': type("'filing_date' | 'period_of_report_date'"),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next_url?': 'string',
      request_id: 'string',
      results: type(
        type({
          'acceptance_datetime?': type('string').describe(
            'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          ),
          accession_number: type('string').describe('Filing Accession Number'),
          entities: type(
            type({
              'company_data?': type({
                cik: type('string').describe('Central Index Key (CIK) Number'),
                name: 'string',
                sic: type('string').describe('Standard Industrial Classification (SIC)'),
                'ticker?': type('string').describe('Ticker'),
              }),
              relation: type("'filer'").describe('Relationship of this entity to the filing.'),
            }).describe('A filing entity (e.g. the document filer).'),
          )
            .array()
            .describe('Entities related to the filing (e.g. the document filers).'),
          files_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of files associated with the filing.'),
          filing_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The date when the filing was filed in YYYYMMDD format.'),
          id: type('string').describe('Unique identifier for the filing.'),
          period_of_report_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The period of report for the filing in YYYYMMDD format.'),
          source_url: type('string.url').describe(
            'The source URL is a link back to the upstream source for this filing\ndocument.',
          ),
          type: type("'10-K' | '10-Q'").describe('Filing Type'),
          download_url: 'unknown',
        }),
      ).array(),
      status: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReferenceSecFilingsFilingId = os
  .route({
    method: 'GET',
    path: '/v1/reference/sec/filings/{filing_id}',
    tags: ['reference:sec:filing'],
    summary: 'SEC Filing',
    description: 'Get filing',
    successDescription: 'FIXME',
  })
  .input(type({ filing_id: type('string').describe('Unique identifier for the filing.') }))
  .output(
    type({
      'results?': type({
        'acceptance_datetime?': type('string').describe(
          'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
        ),
        accession_number: type('string').describe('Filing Accession Number'),
        entities: type(
          type({
            'company_data?': type({
              cik: type('string').describe('Central Index Key (CIK) Number'),
              name: 'string',
              sic: type('string').describe('Standard Industrial Classification (SIC)'),
              'ticker?': type('string').describe('Ticker'),
            }),
            relation: type("'filer'").describe('Relationship of this entity to the filing.'),
          }).describe('A filing entity (e.g. the document filer).'),
        )
          .array()
          .describe('Entities related to the filing (e.g. the document filers).'),
        files_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of files associated with the filing.'),
        filing_date: type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        id: type('string').describe('Unique identifier for the filing.'),
        period_of_report_date: type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        source_url: type('string.url').describe(
          'The source URL is a link back to the upstream source for this filing\ndocument.',
        ),
        type: type("'10-K' | '10-Q'").describe('Filing Type'),
        download_url: 'unknown',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReferenceSecFilingsFilingIdFiles = os
  .route({
    method: 'GET',
    path: '/v1/reference/sec/filings/{filing_id}/files',
    tags: ['reference:sec:filing:files'],
    summary: 'SEC Filing Files',
    description: 'List filing files',
    successDescription: 'FIXME',
  })
  .input(
    type({
      filing_id: type('string').describe('Unique identifier for the filing.'),
      'sequence?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'filename?': type('string').describe('The name for the file.'),
      'sequence.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'sequence.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'sequence.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'sequence.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'filename.gte?': type('string').describe('The name for the file.'),
      'filename.gt?': type('string').describe('The name for the file.'),
      'filename.lte?': type('string').describe('The name for the file.'),
      'filename.lt?': type('string').describe('The name for the file.'),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': type("'sequence' | 'filename'"),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next_url?': 'string',
      request_id: 'string',
      results: type(
        type({
          description: type('string').describe('A description for the contents of the file.'),
          'filename?': type('string').describe('The name for the file.'),
          id: type('string').describe('An identifier unique to the filing for this data entry.'),
          sequence: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('File Sequence Number'),
          size_bytes: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The size of the file in bytes.'),
          source_url: type('string.url').describe(
            'The source URL is a link back to the upstream source for this file.',
          ),
          type: type('string').describe('The type of document contained in the file.'),
          file: 'unknown',
        }).describe(
          'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
        ),
      ).array(),
      status: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReferenceSecFilingsFilingIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/v1/reference/sec/filings/{filing_id}/files/{file_id}',
    tags: ['reference:sec:filing:file'],
    summary: 'SEC Filing File',
    description: 'Get filing file',
    successDescription: 'The file data.',
  })
  .input(
    type({
      filing_id: type('string').describe('Unique identifier for the filing.'),
      file_id: type('string').describe('An identifier unique to the filing for this data entry.'),
    }),
  )
  .output(
    type({
      description: type('string').describe('A description for the contents of the file.'),
      'filename?': type('string').describe('The name for the file.'),
      id: type('string').describe('An identifier unique to the filing for this data entry.'),
      sequence: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      size_bytes: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The size of the file in bytes.'),
      source_url: type('string.url').describe(
        'The source URL is a link back to the upstream source for this file.',
      ),
      type: type('string').describe('The type of document contained in the file.'),
      file: 'unknown',
    }).describe(
      'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RelatedCompaniesTicker = os
  .route({
    method: 'GET',
    path: '/v1/related-companies/{ticker}',
    tags: ['reference:related:companies'],
    summary: 'Related Companies',
    description:
      'Get a list of tickers related to the queried ticker based on News and Returns data.',
    successDescription: 'Related Companies.',
  })
  .input(type({ ticker: type('string') }))
  .output(
    type({
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          ticker: type('string').describe('A ticker related to the requested ticker.'),
        }).describe('The tickers related to the requested ticker.'),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
      'ticker?': type('string').describe('The ticker being queried.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
