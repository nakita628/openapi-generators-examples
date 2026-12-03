import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV2AggsGroupedLocaleGlobalMarketCryptoDate = os
  .route({
    method: 'GET',
    path: '/v2/aggs/grouped/locale/global/market/crypto/{date}',
    tags: ['crypto:aggregates'],
    summary: 'Grouped Daily (Bars)',
    description:
      'Get the daily open, high, low, and close (OHLC) for the entire cryptocurrency markets.\n',
    successDescription: 'The previous day OHLC for the ticker.',
  })
  .input(
    type({
      date: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
        queryCount: type('number.integer').describe(
          'The number of aggregates (minute or day) used to generate the response.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        resultsCount: type('number.integer').describe(
          'The total number of results for this request.',
        ),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsGroupedLocaleGlobalMarketFxDate = os
  .route({
    method: 'GET',
    path: '/v2/aggs/grouped/locale/global/market/fx/{date}',
    tags: ['fx:aggregates'],
    summary: 'Grouped Daily (Bars)',
    description: 'Get the daily open, high, low, and close (OHLC) for the entire forex markets.\n',
    successDescription: 'Previous day OHLC for ticker',
  })
  .input(
    type({
      date: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
        queryCount: type('number.integer').describe(
          'The number of aggregates (minute or day) used to generate the response.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        resultsCount: type('number.integer').describe(
          'The total number of results for this request.',
        ),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsGroupedLocaleUsMarketStocksDate = os
  .route({
    method: 'GET',
    path: '/v2/aggs/grouped/locale/us/market/stocks/{date}',
    tags: ['stocks:aggregates'],
    summary: 'Grouped Daily (Bars)',
    description:
      'Get the daily open, high, low, and close (OHLC) for the entire stocks/equities markets.\n',
    successDescription: 'Previous day OHLC for ticker',
  })
  .input(
    type({
      date: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
        queryCount: type('number.integer').describe(
          'The number of aggregates (minute or day) used to generate the response.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        resultsCount: type('number.integer').describe(
          'The total number of results for this request.',
        ),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerCryptoTickerPrev = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{cryptoTicker}/prev',
    tags: ['crypto:aggregates'],
    summary: 'Previous Close',
    description:
      "Get the previous day's open, high, low, and close (OHLC) for the specified cryptocurrency pair.\n",
    successDescription: 'The previous day OHLC for a ticker.',
  })
  .input(
    type({
      cryptoTicker: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{cryptoTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    tags: ['crypto:aggregates'],
    summary: 'Aggregates (Bars)',
    description:
      'Get aggregate bars for a cryptocurrency pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
    successDescription: 'Cryptocurrency Aggregates.',
  })
  .input(
    type({
      cryptoTicker: type('string'),
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: type(
        "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      ),
      from: type('string'),
      to: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'asc' | 'desc'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerForexTickerPrev = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{forexTicker}/prev',
    tags: ['fx:aggregates'],
    summary: 'Previous Close',
    description:
      "Get the previous day's open, high, low, and close (OHLC) for the specified forex pair.\n",
    successDescription: 'The previous day OHLC for the ticker.',
  })
  .input(
    type({
      forexTicker: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerForexTickerRangeMultiplierTimespanFromTo = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{forexTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    tags: ['fx:aggregates'],
    summary: 'Aggregates (Bars)',
    description:
      'Get aggregate bars for a forex pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
    successDescription: 'Forex Aggregates.',
  })
  .input(
    type({
      forexTicker: type('string'),
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: type(
        "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      ),
      from: type('string'),
      to: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'asc' | 'desc'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerIndicesTickerPrev = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{indicesTicker}/prev',
    tags: ['indices:aggregates'],
    summary: 'Previous Close',
    description:
      "Get the previous day's open, high, low, and close (OHLC) for the specified index.\n",
    successDescription: 'The previous day OHLC for a index.',
  })
  .input(type({ indicesTicker: type('string') }))
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close value for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest value for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest value for the symbol in the given time period.'),
            o: type('number').describe('The open value for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{indicesTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    tags: ['indices:aggregates'],
    summary: 'Aggregates (Bars)',
    description:
      'Get aggregate bars for an index over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
    successDescription: 'Index Aggregates.',
  })
  .input(
    type({
      indicesTicker: type('string'),
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: type(
        "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      ),
      from: type('string'),
      to: type('string'),
      'sort?': type("'asc' | 'desc'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close value for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest value for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest value for the symbol in the given time period.'),
            o: type('number').describe('The open value for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerOptionsTickerPrev = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{optionsTicker}/prev',
    tags: ['options:aggregates'],
    summary: 'Previous Close',
    description:
      "Get the previous day's open, high, low, and close (OHLC) for the specified option contract.\n",
    successDescription: 'The previous day OHLC for the options contract.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{optionsTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    tags: ['options:aggregates'],
    summary: 'Aggregates (Bars)',
    description:
      'Get aggregate bars for an option contract over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
    successDescription: 'Options Aggregates.',
  })
  .input(
    type({
      optionsTicker: type('string'),
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: type(
        "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      ),
      from: type('string'),
      to: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'asc' | 'desc'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerStocksTickerPrev = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{stocksTicker}/prev',
    tags: ['stocks:aggregates'],
    summary: 'Previous Close',
    description:
      "Get the previous day's open, high, low, and close (OHLC) for the specified stock ticker.\n",
    successDescription: 'The previous day OHLC for the ticker.',
  })
  .input(
    type({
      stocksTicker: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo = os
  .route({
    method: 'GET',
    path: '/v2/aggs/ticker/{stocksTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    tags: ['stocks:aggregates'],
    summary: 'Aggregates (Bars)',
    description:
      'Get aggregate bars for a stock over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
    successDescription: 'Stock Aggregates.',
  })
  .input(
    type({
      stocksTicker: type('string'),
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: type(
        "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      ),
      from: type('string'),
      to: type('string'),
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'asc' | 'desc'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ).and(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LastNbboStocksTicker = os
  .route({
    method: 'GET',
    path: '/v2/last/nbbo/{stocksTicker}',
    tags: ['stocks:last:quote'],
    summary: 'Last Quote',
    description: 'Get the most recent NBBO (Quote) tick for a given stock.',
    successDescription: 'The last NBBO tick for this stock.',
  })
  .input(type({ stocksTicker: type('string') }))
  .output(
    type({
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        'P?': type('number').describe('The ask price.'),
        'S?': type('number.integer').describe(
          'The ask size. This represents the number of shares sellers are offering at the given ask price.',
        ),
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        'X?': type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        'c?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        'f?': type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        'i?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The indicator code.',
          ),
        )
          .array()
          .describe(
            'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
          ),
        'p?': type('number').describe('The bid price.'),
        q: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          ),
        's?': type('number.integer').describe(
          'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
        ),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        'x?': type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
        'z?': type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
        ),
      }),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LastTradeOptionsTicker = os
  .route({
    method: 'GET',
    path: '/v2/last/trade/{optionsTicker}',
    tags: ['options:last:trade'],
    summary: 'Last Trade',
    description: 'Get the most recent trade for a given options contract.',
    successDescription: 'The last trade for this options contract.',
  })
  .input(type({ optionsTicker: type('string') }))
  .output(
    type({
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        'c?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
          ),
        'e?': type('number.integer').describe('The trade correction indicator.'),
        'f?': type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        ),
        q: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          ),
        'r?': type('number.integer').describe(
          'The ID for the Trade Reporting Facility where the trade took place.',
        ),
        's?': type('number').describe('The size of a trade (also known as volume).'),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        x: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
        'z?': type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
        ),
      }),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LastTradeStocksTicker = os
  .route({
    method: 'GET',
    path: '/v2/last/trade/{stocksTicker}',
    tags: ['stocks:last:trade'],
    summary: 'Last Trade',
    description: 'Get the most recent trade for a given stock.',
    successDescription: 'The last trade for this stock.',
  })
  .input(type({ stocksTicker: type('string') }))
  .output(
    type({
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        'c?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        ds: type('string').describe(
          'The size of the trade including the fractional component. This is represented as a decimal string.',
        ),
        'e?': type('number.integer').describe('The trade correction indicator.'),
        'f?': type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        ),
        q: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          ),
        'r?': type('number.integer').describe(
          'The ID for the Trade Reporting Facility where the trade took place.',
        ),
        's?': type('number').describe('The size of a trade (also known as volume).'),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        x: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
        'z?': type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
        ),
      }),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ReferenceNews = os
  .route({
    method: 'GET',
    path: '/v2/reference/news',
    tags: ['reference:news'],
    summary: 'Ticker News',
    description:
      'Get the most recent news articles relating to a stock ticker symbol, including a summary of the article and a link to the original source.',
    successDescription: 'An array of news articles.',
  })
  .input(
    type({
      'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      'published_utc?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'ticker.gte?': type('string').describe('The exchange symbol that this item is traded under.'),
      'ticker.gt?': type('string').describe('The exchange symbol that this item is traded under.'),
      'ticker.lte?': type('string').describe('The exchange symbol that this item is traded under.'),
      'ticker.lt?': type('string').describe('The exchange symbol that this item is traded under.'),
      'published_utc.gte?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'published_utc.gt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'published_utc.lte?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'published_utc.lt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'order?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': type("'published_utc'"),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'amp_url?': type('string').describe(
            'The mobile friendly Accelerated Mobile Page (AMP) URL.',
          ),
          article_url: type('string').describe('A link to the news article.'),
          author: type('string').describe("The article's author."),
          'description?': type('string').describe('A description of the article.'),
          id: type('string').describe('Unique identifier for the article.'),
          'image_url?': type('string').describe("The article's image URL."),
          'insights?': type(
            type({
              sentiment: type("'positive' | 'neutral' | 'negative'").describe(
                'The sentiment of the insight.',
              ),
              sentiment_reasoning: type('string').describe('The reasoning behind the sentiment.'),
              ticker: type('string').describe('The ticker symbol associated with the insight.'),
            }),
          )
            .array()
            .describe('The insights related to the article.'),
          'keywords?': type('string[]').describe(
            'The keywords associated with the article (which will vary depending on\nthe publishing source).',
          ),
          published_utc: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
          ),
          publisher: type({
            'favicon_url?': type('string').describe("The publisher's homepage favicon URL."),
            homepage_url: type('string').describe("The publisher's homepage URL."),
            logo_url: type('string').describe("The publisher's logo URL."),
            name: type('string').describe("The publisher's name."),
          }).describe(
            "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
          ),
          tickers: type(
            type('string').describe('The exchange symbol that this item is traded under.'),
          )
            .array()
            .describe('The ticker symbols associated with the article.'),
          title: type('string').describe('The title of the news article.'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsCryptoTickers = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/crypto/tickers',
    tags: ['crypto:snapshot'],
    summary: 'All Tickers',
    description:
      'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded cryptocurrency symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
    successDescription: 'Get current state for all tickers',
  })
  .input(
    type({
      'tickers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type(type({ status: type('string').describe("The status of this request's response.") })).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastTrade: type({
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
              s: type('number').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
              x: type('number.integer').describe(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            }).describe('The most recent trade for this ticker.'),
            min: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersTicker = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}',
    tags: ['crypto:snapshot'],
    summary: 'Ticker',
    description:
      'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded cryptocurrency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
    successDescription: 'Get current state for a ticker',
  })
  .input(type({ ticker: type('string') }))
  .output(
    type(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({ request_id: type('string').describe('A request id assigned by the server.') }),
      ),
    ).and(
      type({
        'ticker?': type({
          day: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe('The most recent daily bar for this ticker.'),
          'fmv?': type('number').describe(
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          lastTrade: type({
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
            s: type('number').describe('The size (volume) of the trade.'),
            t: type('number.integer').describe(
              'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
            ),
            x: type('number.integer').describe(
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            ),
          }).describe('The most recent trade for this ticker.'),
          min: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            n: type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe('The most recent minute bar for this ticker.'),
          prevDay: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe("The previous day's bar for this ticker."),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          todaysChange: type('number').describe('The value of the change from the previous day.'),
          todaysChangePerc: type('number').describe(
            'The percentage change since the previous day.',
          ),
          updated: type('number.integer').describe('The last updated timestamp.'),
        }).describe('Contains the requested snapshot data for the specified ticker.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}/book',
    tags: ['crypto:snapshot'],
    summary: 'Ticker Full Book (L2)',
    description:
      'Get the current level 2 book of a single ticker. This is the combined book from all of the exchanges.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
    successDescription: 'Get current level 2 book for a ticker',
  })
  .input(type({ ticker: type('string') }))
  .output(
    type(type('string').describe("The status of this request's response.")).and(
      type({
        'data?': type({
          askCount: type('number').describe('The combined total number of asks in the book.'),
          asks: type(
            type({
              p: type('number').describe('The price of this book level.'),
              x: type({}).describe(
                'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
              ),
            }),
          ).array(),
          bidCount: type('number').describe('The combined total number of bids in the book.'),
          bids: type(
            type({
              p: type('number').describe('The price of this book level.'),
              x: type({}).describe(
                'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
              ),
            }),
          ).array(),
          spread: type('number').describe(
            'The difference between the best bid and the best ask price across exchanges.',
          ),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          updated: type('number.integer').describe('The last updated timestamp.'),
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsCryptoDirection = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/crypto/{direction}',
    tags: ['crypto:snapshot'],
    summary: 'Gainers/Losers',
    description:
      "Get the current top 20 gainers or losers of the day in cryptocurrency markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
    successDescription: 'Get the current gainers / losers of the day',
  })
  .input(type({ direction: type("'gainers' | 'losers'") }))
  .output(
    type(type('string').describe("The status of this request's response.")).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastTrade: type({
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
              s: type('number').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
              x: type('number.integer').describe(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            }).describe('The most recent trade for this ticker.'),
            min: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsForexTickers = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/forex/tickers',
    tags: ['fx:snapshot'],
    summary: 'All Tickers',
    description:
      'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded forex symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
    successDescription: 'Get current state for all tickers',
  })
  .input(
    type({
      'tickers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type(type({ status: type('string').describe("The status of this request's response.") })).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastQuote: type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp of the quote.',
              ),
              x: type('number.integer').describe('The exchange ID on which this quote happened.'),
            }).describe('The most recent quote for this ticker.'),
            min: type({
              'c?': type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'h?': type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              'l?': type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              'o?': type('number').describe(
                'The open price for the symbol in the given time period.',
              ),
              't?': type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              'v?': type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsForexTickersTicker = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/forex/tickers/{ticker}',
    tags: ['fx:snapshot'],
    summary: 'Ticker',
    description:
      'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded currency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
    successDescription: 'Get current state for a ticker',
  })
  .input(type({ ticker: type('string') }))
  .output(
    type(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({ request_id: type('string').describe('A request id assigned by the server.') }),
      ),
    ).and(
      type({
        'ticker?': type({
          day: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
          }).describe(
            'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
          ),
          'fmv?': type('number').describe(
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          lastQuote: type({
            a: type('number').describe('The ask price.'),
            b: type('number').describe('The bid price.'),
            t: type('number.integer').describe('The millisecond accuracy timestamp of the quote.'),
            x: type('number.integer').describe('The exchange ID on which this quote happened.'),
          }).describe('The most recent quote for this ticker.'),
          min: type({
            'c?': type('number').describe(
              'The close price for the symbol in the given time period.',
            ),
            'h?': type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            'l?': type('number').describe(
              'The lowest price for the symbol in the given time period.',
            ),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            'o?': type('number').describe(
              'The open price for the symbol in the given time period.',
            ),
            't?': type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            'v?': type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
          }).describe('The most recent minute bar for this ticker.'),
          prevDay: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe(
            "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
          ),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          todaysChange: type('number').describe('The value of the change from the previous day.'),
          todaysChangePerc: type('number').describe(
            'The percentage change since the previous day.',
          ),
          updated: type('number.integer').describe('The last updated timestamp.'),
        }).describe('Contains the requested snapshot data for the specified ticker.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleGlobalMarketsForexDirection = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/global/markets/forex/{direction}',
    tags: ['fx:snapshot'],
    summary: 'Gainers/Losers',
    description:
      "Get the current top 20 gainers or losers of the day in forex markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
    successDescription: 'Get the current gainers / losers of the day',
  })
  .input(type({ direction: type("'gainers' | 'losers'") }))
  .output(
    type(type({ status: type('string').describe("The status of this request's response.") })).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastQuote: type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp of the quote.',
              ),
              x: type('number.integer').describe('The exchange ID on which this quote happened.'),
            }).describe('The most recent quote for this ticker.'),
            min: type({
              'c?': type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'h?': type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              'l?': type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              'o?': type('number').describe(
                'The open price for the symbol in the given time period.',
              ),
              't?': type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              'v?': type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleUsMarketsStocksTickers = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/us/markets/stocks/tickers',
    tags: ['stocks:snapshot'],
    summary: 'All Tickers',
    description:
      'Get the most up-to-date market data for all traded stock symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
    successDescription: 'Get current state for all tickers',
  })
  .input(
    type({
      'tickers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'tickers?': type(
          type({
            'day?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'lastQuote?': type({
              P: type('number').describe('The ask price.'),
              S: type('number.integer').describe('The ask size in lots.'),
              p: type('number').describe('The bid price.'),
              s: type('number.integer').describe('The bid size in lots.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
            }).describe(
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            ),
            'lastTrade?': type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              ds: type('string').describe(
                'The size of the trade including fractional shares, respresented as a string.',
              ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number.integer').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            }).describe(
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            ),
            'min?': type({
              av: type('number.integer').describe('The accumulated volume.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              dav: type('string').describe(
                'The accumulated volume including fractional shares, respresented as a string.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            'prevDay?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            'ticker?': type('string').describe(
              'The exchange symbol that this item is traded under.',
            ),
            'todaysChange?': type('number').describe(
              'The value of the change from the previous day.',
            ),
            'todaysChangePerc?': type('number').describe(
              'The percentage change since the previous day.',
            ),
            'updated?': type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleUsMarketsStocksTickersStocksTicker = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/us/markets/stocks/tickers/{stocksTicker}',
    tags: ['stocks:snapshot'],
    summary: 'Ticker',
    description:
      'Get the most up-to-date market data for a single traded stock ticker.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
    successDescription: 'Get current state for a ticker',
  })
  .input(type({ stocksTicker: type('string') }))
  .output(
    type(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({ request_id: type('string').describe('A request id assigned by the server.') }),
      ),
    ).and(
      type({
        'ticker?': type({
          'day?': type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            'dv?': type('string').describe(
              'The volume including fractional shares, respresented as a string.',
            ),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe('The most recent daily bar for this ticker.'),
          'fmv?': type('number').describe(
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          'lastQuote?': type({
            P: type('number').describe('The ask price.'),
            S: type('number.integer').describe('The ask size in lots.'),
            p: type('number').describe('The bid price.'),
            s: type('number.integer').describe('The bid size in lots.'),
            t: type('number.integer').describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
          }).describe(
            'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
          ),
          'lastTrade?': type({
            c: type(type('number.integer').describe('The condition code.'))
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            ds: type('string').describe(
              'The size of the trade including fractional shares, respresented as a string.',
            ),
            i: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
            p: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
            s: type('number.integer').describe('The size (volume) of the trade.'),
            t: type('number.integer').describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
            x: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          }).describe(
            'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
          ),
          'min?': type({
            av: type('number.integer').describe('The accumulated volume.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            dav: type('string').describe(
              'The accumulated volume including fractional shares, respresented as a string.',
            ),
            'dv?': type('string').describe(
              'The volume including fractional shares, respresented as a string.',
            ),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            n: type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe('The most recent minute bar for this ticker.'),
          'prevDay?': type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe("The previous day's bar for this ticker."),
          'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
          'todaysChange?': type('number').describe(
            'The value of the change from the previous day.',
          ),
          'todaysChangePerc?': type('number').describe(
            'The percentage change since the previous day.',
          ),
          'updated?': type('number.integer').describe('The last updated timestamp.'),
        }).describe('Contains the requested snapshot data for the specified ticker.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SnapshotLocaleUsMarketsStocksDirection = os
  .route({
    method: 'GET',
    path: '/v2/snapshot/locale/us/markets/stocks/{direction}',
    tags: ['stocks:snapshot'],
    summary: 'Gainers/Losers',
    description:
      "Get the most up-to-date market data for the current top 20 gainers or losers of the day in the stocks/equities markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\nThis output will only include tickers with a trading volume of 10,000 or more.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges.\n",
    successDescription: 'Get the current tickers of the day',
  })
  .input(
    type({
      direction: type("'gainers' | 'losers'"),
      'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(type({ status: type('string').describe("The status of this request's response.") })).and(
      type({
        'tickers?': type(
          type({
            'day?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'lastQuote?': type({
              P: type('number').describe('The ask price.'),
              S: type('number.integer').describe('The ask size in lots.'),
              p: type('number').describe('The bid price.'),
              s: type('number.integer').describe('The bid size in lots.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
            }).describe(
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            ),
            'lastTrade?': type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              ds: type('string').describe(
                'The size of the trade including fractional shares, respresented as a string.',
              ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number.integer').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            }).describe(
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            ),
            'min?': type({
              av: type('number.integer').describe('The accumulated volume.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              dav: type('string').describe(
                'The accumulated volume including fractional shares, respresented as a string.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            'prevDay?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            'ticker?': type('string').describe(
              'The exchange symbol that this item is traded under.',
            ),
            'todaysChange?': type('number').describe(
              'The value of the change from the previous day.',
            ),
            'todaysChangePerc?': type('number').describe(
              'The percentage change since the previous day.',
            ),
            'updated?': type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TicksStocksNbboTickerDate = os
  .route({
    method: 'GET',
    path: '/v2/ticks/stocks/nbbo/{ticker}/{date}',
    tags: ['stocks:quotes'],
    summary: 'Quotes (NBBO)',
    description: 'Get NBBO quotes for a given ticker symbol on a specified date.\n',
    successDescription: 'A list of quotes.',
  })
  .input(
    type({
      ticker: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timestamp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timestampLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type({
        'db_latency?': type('number.integer').describe(
          'Latency in milliseconds for the query results from the database.',
        ),
        'results_count?': type('number.integer').describe(
          'The total number of results for this request.',
        ),
        'success?': type('boolean').describe(
          'Whether or not this query was executed successfully.',
        ),
        'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      }),
    ).and(
      type({
        'results?': type(
          type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              f: type('number.integer').describe(
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
              ),
              q: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                ),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
              y: type('number.integer').describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              ),
            }),
          ).and(
            type({
              P: type('number').describe('The ask price.'),
              S: type('number.integer').describe(
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
              ),
              X: type('number.integer').describe(
                'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              i: type(type('number.integer').describe('The indicator code.\n'))
                .array()
                .describe(
                  'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                ),
              p: type('number').describe('The bid price.'),
              s: type('number.integer').describe(
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
              ),
              x: type('number.integer').describe(
                'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              z: type('number.integer').describe(
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
              ),
            }),
          ),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TicksStocksTradesTickerDate = os
  .route({
    method: 'GET',
    path: '/v2/ticks/stocks/trades/{ticker}/{date}',
    tags: ['stocks:trades'],
    summary: 'Trades',
    description: 'Get trades for a given ticker symbol on a specified date.\n',
    successDescription: 'A list of trades.',
  })
  .input(
    type({
      ticker: type('string'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timestamp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timestampLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type({
        'db_latency?': type('number.integer').describe(
          'Latency in milliseconds for the query results from the database.',
        ),
        'results_count?': type('number.integer').describe(
          'The total number of results for this request.',
        ),
        'success?': type('boolean').describe(
          'Whether or not this query was executed successfully.',
        ),
        'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      }),
    ).and(
      type({
        'results?': type(
          type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              f: type('number.integer').describe(
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
              ),
              q: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                ),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
              y: type('number.integer').describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              ),
            }),
          ).and(
            type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              e: type('number.integer').describe('The trade correction indicator.\n'),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              r: type('number.integer').describe(
                'The ID for the Trade Reporting Facility where the trade took place.\n',
              ),
              s: type('number').describe('The size of a trade (also known as volume).\n'),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              z: type('number.integer').describe(
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
              ),
            }),
          ),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
