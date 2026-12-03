import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      date: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      date: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      date: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_otc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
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
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      cryptoTicker: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      cryptoTicker: v.string(),
      multiplier: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timespan: v.picklist(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: v.string(),
      to: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      forexTicker: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      forexTicker: v.string(),
      multiplier: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timespan: v.picklist(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: v.string(),
      to: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ indicesTicker: v.string() }))
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close value for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest value for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest value for the symbol in the given time period.'),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open value for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      indicesTicker: v.string(),
      multiplier: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timespan: v.picklist(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: v.string(),
      to: v.string(),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close value for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest value for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest value for the symbol in the given time period.'),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open value for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      optionsTicker: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      optionsTicker: v.string(),
      multiplier: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timespan: v.picklist(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: v.string(),
      to: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      stocksTicker: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      stocksTicker: v.string(),
      multiplier: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timespan: v.picklist(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: v.string(),
      to: v.string(),
      adjusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
      }),
      v.object({
        adjusted: v.pipe(
          v.boolean(),
          v.description('Whether or not this response was adjusted for splits.'),
        ),
        queryCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of aggregates (minute or day) used to generate the response.'),
        ),
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
        resultsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of results for this request.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                ),
                o: v.pipe(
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
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.optional(
                  v.pipe(v.number(), v.description('The volume weighted average price.')),
                ),
              }),
            ),
            v.description('An array of results containing the requested data.'),
          ),
        }),
      ),
      v.partial(
        v.object({
          next_url: v.pipe(
            v.string(),
            v.description('If present, this value can be used to fetch the next page of data.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ stocksTicker: v.string() }))
  .output(
    v.object({
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.object({
          P: v.optional(v.pipe(v.number(), v.description('The ask price.'))),
          S: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
              ),
            ),
          ),
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          X: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            ),
          ),
          c: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The condition code.'),
                ),
              ),
              v.description(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            ),
          ),
          f: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
              ),
            ),
          ),
          i: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The indicator code.'),
                ),
              ),
              v.description(
                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
              ),
            ),
          ),
          p: v.optional(v.pipe(v.number(), v.description('The bid price.'))),
          q: v.pipe(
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
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          ),
          s: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
              ),
            ),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
          ),
          x: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            ),
          ),
          y: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            ),
          ),
          z: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
              ),
            ),
          ),
        }),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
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
  .input(v.object({ optionsTicker: v.string() }))
  .output(
    v.object({
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The condition code.'),
                ),
              ),
              v.description(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            ),
          ),
          e: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The trade correction indicator.'),
            ),
          ),
          f: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
              ),
            ),
          ),
          i: v.pipe(
            v.string(),
            v.description(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            ),
          ),
          p: v.pipe(
            v.number(),
            v.description(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
          ),
          q: v.pipe(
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
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          ),
          r: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID for the Trade Reporting Facility where the trade took place.'),
            ),
          ),
          s: v.optional(
            v.pipe(v.number(), v.description('The size of a trade (also known as volume).')),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
          ),
          x: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          ),
          y: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            ),
          ),
          z: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
              ),
            ),
          ),
        }),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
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
  .input(v.object({ stocksTicker: v.string() }))
  .output(
    v.object({
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.optional(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The condition code.'),
                ),
              ),
              v.description(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            ),
          ),
          ds: v.pipe(
            v.string(),
            v.description(
              'The size of the trade including the fractional component. This is represented as a decimal string.',
            ),
          ),
          e: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The trade correction indicator.'),
            ),
          ),
          f: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
              ),
            ),
          ),
          i: v.pipe(
            v.string(),
            v.description(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            ),
          ),
          p: v.pipe(
            v.number(),
            v.description(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
          ),
          q: v.pipe(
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
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          ),
          r: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID for the Trade Reporting Facility where the trade took place.'),
            ),
          ),
          s: v.optional(
            v.pipe(v.number(), v.description('The size of a trade (also known as volume).')),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
          ),
          x: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          ),
          y: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            ),
          ),
          z: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
              ),
            ),
          ),
        }),
      ),
      status: v.pipe(v.string(), v.description("The status of this request's response.")),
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
    v.object({
      ticker: v.optional(
        v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
      ),
      published_utc: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      'ticker.gte': v.optional(
        v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
      ),
      'ticker.gt': v.optional(
        v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
      ),
      'ticker.lte': v.optional(
        v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
      ),
      'ticker.lt': v.optional(
        v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
      ),
      'published_utc.gte': v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      'published_utc.gt': v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      'published_utc.lte': v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      'published_utc.lt': v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['asc'] })),
      ),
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
          v.optional(v.literal('published_utc'), 'published_utc'),
          v.metadata({ examples: ['published_utc'] }),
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
              amp_url: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The mobile friendly Accelerated Mobile Page (AMP) URL.'),
                ),
              ),
              article_url: v.pipe(v.string(), v.description('A link to the news article.')),
              author: v.pipe(v.string(), v.description("The article's author.")),
              description: v.optional(
                v.pipe(v.string(), v.description('A description of the article.')),
              ),
              id: v.pipe(v.string(), v.description('Unique identifier for the article.')),
              image_url: v.optional(v.pipe(v.string(), v.description("The article's image URL."))),
              insights: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      sentiment: v.pipe(
                        v.picklist(['positive', 'neutral', 'negative']),
                        v.description('The sentiment of the insight.'),
                      ),
                      sentiment_reasoning: v.pipe(
                        v.string(),
                        v.description('The reasoning behind the sentiment.'),
                      ),
                      ticker: v.pipe(
                        v.string(),
                        v.description('The ticker symbol associated with the insight.'),
                      ),
                    }),
                  ),
                  v.description('The insights related to the article.'),
                ),
              ),
              keywords: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'The keywords associated with the article (which will vary depending on\nthe publishing source).',
                  ),
                ),
              ),
              published_utc: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
                ),
              ),
              publisher: v.pipe(
                v.object({
                  favicon_url: v.optional(
                    v.pipe(v.string(), v.description("The publisher's homepage favicon URL.")),
                  ),
                  homepage_url: v.pipe(v.string(), v.description("The publisher's homepage URL.")),
                  logo_url: v.pipe(v.string(), v.description("The publisher's logo URL.")),
                  name: v.pipe(v.string(), v.description("The publisher's name.")),
                }),
                v.description(
                  "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
                ),
              ),
              tickers: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('The exchange symbol that this item is traded under.'),
                  ),
                ),
                v.description('The ticker symbols associated with the article.'),
              ),
              title: v.pipe(v.string(), v.description('The title of the news article.')),
            }),
          ),
          v.description('An array of results containing the requested data.'),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
    ),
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
    v.object({
      tickers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          tickers: v.pipe(
            v.array(
              v.object({
                day: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description('The most recent daily bar for this ticker.'),
                ),
                fmv: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                ),
                lastTrade: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The condition code.'),
                        ),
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
                    s: v.pipe(v.number(), v.description('The size (volume) of the trade.')),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                      ),
                    ),
                    x: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                      ),
                    ),
                  }),
                  v.description('The most recent trade for this ticker.'),
                ),
                min: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    n: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of transactions in the aggregate window.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                      ),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description('The most recent minute bar for this ticker.'),
                ),
                prevDay: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description("The previous day's bar for this ticker."),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                todaysChange: v.pipe(
                  v.number(),
                  v.description('The value of the change from the previous day.'),
                ),
                todaysChangePerc: v.pipe(
                  v.number(),
                  v.description('The percentage change since the previous day.'),
                ),
                updated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last updated timestamp.'),
                ),
              }),
            ),
            v.description('An array of snapshot data for the specified tickers.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ ticker: v.string() }))
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.object({
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      }),
      v.partial(
        v.object({
          ticker: v.pipe(
            v.object({
              day: v.pipe(
                v.object({
                  c: v.pipe(
                    v.number(),
                    v.description('The close price for the symbol in the given time period.'),
                  ),
                  h: v.pipe(
                    v.number(),
                    v.description('The highest price for the symbol in the given time period.'),
                  ),
                  l: v.pipe(
                    v.number(),
                    v.description('The lowest price for the symbol in the given time period.'),
                  ),
                  o: v.pipe(
                    v.number(),
                    v.description('The open price for the symbol in the given time period.'),
                  ),
                  v: v.pipe(
                    v.number(),
                    v.description('The trading volume of the symbol in the given time period.'),
                  ),
                  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                }),
                v.description('The most recent daily bar for this ticker.'),
              ),
              fmv: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  ),
                ),
              ),
              lastTrade: v.pipe(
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
                  s: v.pipe(v.number(), v.description('The size (volume) of the trade.')),
                  t: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                    ),
                  ),
                  x: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                    ),
                  ),
                }),
                v.description('The most recent trade for this ticker.'),
              ),
              min: v.pipe(
                v.object({
                  c: v.pipe(
                    v.number(),
                    v.description('The close price for the symbol in the given time period.'),
                  ),
                  h: v.pipe(
                    v.number(),
                    v.description('The highest price for the symbol in the given time period.'),
                  ),
                  l: v.pipe(
                    v.number(),
                    v.description('The lowest price for the symbol in the given time period.'),
                  ),
                  n: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of transactions in the aggregate window.'),
                  ),
                  o: v.pipe(
                    v.number(),
                    v.description('The open price for the symbol in the given time period.'),
                  ),
                  t: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                    ),
                  ),
                  v: v.pipe(
                    v.number(),
                    v.description('The trading volume of the symbol in the given time period.'),
                  ),
                  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                }),
                v.description('The most recent minute bar for this ticker.'),
              ),
              prevDay: v.pipe(
                v.object({
                  c: v.pipe(
                    v.number(),
                    v.description('The close price for the symbol in the given time period.'),
                  ),
                  h: v.pipe(
                    v.number(),
                    v.description('The highest price for the symbol in the given time period.'),
                  ),
                  l: v.pipe(
                    v.number(),
                    v.description('The lowest price for the symbol in the given time period.'),
                  ),
                  o: v.pipe(
                    v.number(),
                    v.description('The open price for the symbol in the given time period.'),
                  ),
                  v: v.pipe(
                    v.number(),
                    v.description('The trading volume of the symbol in the given time period.'),
                  ),
                  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                }),
                v.description("The previous day's bar for this ticker."),
              ),
              ticker: v.pipe(
                v.string(),
                v.description('The exchange symbol that this item is traded under.'),
              ),
              todaysChange: v.pipe(
                v.number(),
                v.description('The value of the change from the previous day.'),
              ),
              todaysChangePerc: v.pipe(
                v.number(),
                v.description('The percentage change since the previous day.'),
              ),
              updated: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The last updated timestamp.'),
              ),
            }),
            v.description('Contains the requested snapshot data for the specified ticker.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ ticker: v.string() }))
  .output(
    v.intersect([
      v.pipe(v.string(), v.description("The status of this request's response.")),
      v.partial(
        v.object({
          data: v.object({
            askCount: v.pipe(
              v.number(),
              v.description('The combined total number of asks in the book.'),
            ),
            asks: v.array(
              v.object({
                p: v.pipe(v.number(), v.description('The price of this book level.')),
                x: v.pipe(
                  v.object({}),
                  v.description(
                    'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                  ),
                ),
              }),
            ),
            bidCount: v.pipe(
              v.number(),
              v.description('The combined total number of bids in the book.'),
            ),
            bids: v.array(
              v.object({
                p: v.pipe(v.number(), v.description('The price of this book level.')),
                x: v.pipe(
                  v.object({}),
                  v.description(
                    'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                  ),
                ),
              }),
            ),
            spread: v.pipe(
              v.number(),
              v.description(
                'The difference between the best bid and the best ask price across exchanges.',
              ),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The exchange symbol that this item is traded under.'),
            ),
            updated: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The last updated timestamp.'),
            ),
          }),
        }),
      ),
    ]),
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
  .input(v.object({ direction: v.picklist(['gainers', 'losers']) }))
  .output(
    v.intersect([
      v.pipe(v.string(), v.description("The status of this request's response.")),
      v.partial(
        v.object({
          tickers: v.pipe(
            v.array(
              v.object({
                day: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description('The most recent daily bar for this ticker.'),
                ),
                fmv: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                ),
                lastTrade: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The condition code.'),
                        ),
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
                    s: v.pipe(v.number(), v.description('The size (volume) of the trade.')),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                      ),
                    ),
                    x: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                      ),
                    ),
                  }),
                  v.description('The most recent trade for this ticker.'),
                ),
                min: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    n: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of transactions in the aggregate window.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                      ),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description('The most recent minute bar for this ticker.'),
                ),
                prevDay: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description("The previous day's bar for this ticker."),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                todaysChange: v.pipe(
                  v.number(),
                  v.description('The value of the change from the previous day.'),
                ),
                todaysChangePerc: v.pipe(
                  v.number(),
                  v.description('The percentage change since the previous day.'),
                ),
                updated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last updated timestamp.'),
                ),
              }),
            ),
            v.description('An array of snapshot data for the specified tickers.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      tickers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          tickers: v.pipe(
            v.array(
              v.object({
                day: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                  }),
                  v.description(
                    'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                  ),
                ),
                fmv: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                ),
                lastQuote: v.pipe(
                  v.object({
                    a: v.pipe(v.number(), v.description('The ask price.')),
                    b: v.pipe(v.number(), v.description('The bid price.')),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The millisecond accuracy timestamp of the quote.'),
                    ),
                    x: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The exchange ID on which this quote happened.'),
                    ),
                  }),
                  v.description('The most recent quote for this ticker.'),
                ),
                min: v.pipe(
                  v.partial(
                    v.object({
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      n: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of transactions in the aggregate window.'),
                      ),
                      o: v.pipe(
                        v.number(),
                        v.description('The open price for the symbol in the given time period.'),
                      ),
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                        ),
                      ),
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                    }),
                  ),
                  v.description('The most recent minute bar for this ticker.'),
                ),
                prevDay: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description(
                    "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                  ),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                todaysChange: v.pipe(
                  v.number(),
                  v.description('The value of the change from the previous day.'),
                ),
                todaysChangePerc: v.pipe(
                  v.number(),
                  v.description('The percentage change since the previous day.'),
                ),
                updated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last updated timestamp.'),
                ),
              }),
            ),
            v.description('An array of snapshot data for the specified tickers.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ ticker: v.string() }))
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.object({
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      }),
      v.partial(
        v.object({
          ticker: v.pipe(
            v.object({
              day: v.pipe(
                v.object({
                  c: v.pipe(
                    v.number(),
                    v.description('The close price for the symbol in the given time period.'),
                  ),
                  h: v.pipe(
                    v.number(),
                    v.description('The highest price for the symbol in the given time period.'),
                  ),
                  l: v.pipe(
                    v.number(),
                    v.description('The lowest price for the symbol in the given time period.'),
                  ),
                  o: v.pipe(
                    v.number(),
                    v.description('The open price for the symbol in the given time period.'),
                  ),
                  v: v.pipe(
                    v.number(),
                    v.description('The trading volume of the symbol in the given time period.'),
                  ),
                }),
                v.description(
                  'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                ),
              ),
              fmv: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  ),
                ),
              ),
              lastQuote: v.pipe(
                v.object({
                  a: v.pipe(v.number(), v.description('The ask price.')),
                  b: v.pipe(v.number(), v.description('The bid price.')),
                  t: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The millisecond accuracy timestamp of the quote.'),
                  ),
                  x: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The exchange ID on which this quote happened.'),
                  ),
                }),
                v.description('The most recent quote for this ticker.'),
              ),
              min: v.pipe(
                v.partial(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    n: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of transactions in the aggregate window.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                      ),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                  }),
                ),
                v.description('The most recent minute bar for this ticker.'),
              ),
              prevDay: v.pipe(
                v.object({
                  c: v.pipe(
                    v.number(),
                    v.description('The close price for the symbol in the given time period.'),
                  ),
                  h: v.pipe(
                    v.number(),
                    v.description('The highest price for the symbol in the given time period.'),
                  ),
                  l: v.pipe(
                    v.number(),
                    v.description('The lowest price for the symbol in the given time period.'),
                  ),
                  o: v.pipe(
                    v.number(),
                    v.description('The open price for the symbol in the given time period.'),
                  ),
                  v: v.pipe(
                    v.number(),
                    v.description('The trading volume of the symbol in the given time period.'),
                  ),
                  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                }),
                v.description(
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                ),
              ),
              ticker: v.pipe(
                v.string(),
                v.description('The exchange symbol that this item is traded under.'),
              ),
              todaysChange: v.pipe(
                v.number(),
                v.description('The value of the change from the previous day.'),
              ),
              todaysChangePerc: v.pipe(
                v.number(),
                v.description('The percentage change since the previous day.'),
              ),
              updated: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The last updated timestamp.'),
              ),
            }),
            v.description('Contains the requested snapshot data for the specified ticker.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ direction: v.picklist(['gainers', 'losers']) }))
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          tickers: v.pipe(
            v.array(
              v.object({
                day: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                  }),
                  v.description(
                    'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                  ),
                ),
                fmv: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                ),
                lastQuote: v.pipe(
                  v.object({
                    a: v.pipe(v.number(), v.description('The ask price.')),
                    b: v.pipe(v.number(), v.description('The bid price.')),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The millisecond accuracy timestamp of the quote.'),
                    ),
                    x: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The exchange ID on which this quote happened.'),
                    ),
                  }),
                  v.description('The most recent quote for this ticker.'),
                ),
                min: v.pipe(
                  v.partial(
                    v.object({
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      n: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of transactions in the aggregate window.'),
                      ),
                      o: v.pipe(
                        v.number(),
                        v.description('The open price for the symbol in the given time period.'),
                      ),
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                        ),
                      ),
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                    }),
                  ),
                  v.description('The most recent minute bar for this ticker.'),
                ),
                prevDay: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
                      v.number(),
                      v.description('The open price for the symbol in the given time period.'),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description(
                    "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                  ),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                todaysChange: v.pipe(
                  v.number(),
                  v.description('The value of the change from the previous day.'),
                ),
                todaysChangePerc: v.pipe(
                  v.number(),
                  v.description('The percentage change since the previous day.'),
                ),
                updated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last updated timestamp.'),
                ),
              }),
            ),
            v.description('An array of snapshot data for the specified tickers.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      tickers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_otc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of results for this request.'),
          ),
        ),
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          tickers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  day: v.pipe(
                    v.object({
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      dv: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The volume including fractional shares, respresented as a string.',
                          ),
                        ),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      o: v.pipe(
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
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                      vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                    }),
                    v.description('The most recent daily bar for this ticker.'),
                  ),
                  fmv: v.pipe(
                    v.number(),
                    v.description(
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                  lastQuote: v.pipe(
                    v.object({
                      P: v.pipe(v.number(), v.description('The ask price.')),
                      S: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The ask size in lots.'),
                      ),
                      p: v.pipe(v.number(), v.description('The bid price.')),
                      s: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The bid size in lots.'),
                      ),
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        ),
                      ),
                    }),
                    v.description(
                      'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                    ),
                  ),
                  lastTrade: v.pipe(
                    v.object({
                      c: v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The condition code.'),
                          ),
                        ),
                        v.description(
                          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                        ),
                      ),
                      ds: v.pipe(
                        v.string(),
                        v.description(
                          'The size of the trade including fractional shares, respresented as a string.',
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
                      s: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The size (volume) of the trade.'),
                      ),
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        ),
                      ),
                      x: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    }),
                    v.description(
                      'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                    ),
                  ),
                  min: v.pipe(
                    v.object({
                      av: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The accumulated volume.'),
                      ),
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      dav: v.pipe(
                        v.string(),
                        v.description(
                          'The accumulated volume including fractional shares, respresented as a string.',
                        ),
                      ),
                      dv: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The volume including fractional shares, respresented as a string.',
                          ),
                        ),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      n: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of transactions in the aggregate window.'),
                      ),
                      o: v.pipe(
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
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                        ),
                      ),
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                      vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                    }),
                    v.description('The most recent minute bar for this ticker.'),
                  ),
                  prevDay: v.pipe(
                    v.object({
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      o: v.pipe(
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
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                      vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                    }),
                    v.description("The previous day's bar for this ticker."),
                  ),
                  ticker: v.pipe(
                    v.string(),
                    v.description('The exchange symbol that this item is traded under.'),
                  ),
                  todaysChange: v.pipe(
                    v.number(),
                    v.description('The value of the change from the previous day.'),
                  ),
                  todaysChangePerc: v.pipe(
                    v.number(),
                    v.description('The percentage change since the previous day.'),
                  ),
                  updated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The last updated timestamp.'),
                  ),
                }),
              ),
            ),
            v.description('An array of snapshot data for the specified tickers.'),
          ),
        }),
      ),
    ]),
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
  .input(v.object({ stocksTicker: v.string() }))
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.object({
        request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      }),
      v.partial(
        v.object({
          ticker: v.pipe(
            v.partial(
              v.object({
                day: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    dv: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The volume including fractional shares, respresented as a string.',
                        ),
                      ),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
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
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description('The most recent daily bar for this ticker.'),
                ),
                fmv: v.pipe(
                  v.number(),
                  v.description(
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  ),
                ),
                lastQuote: v.pipe(
                  v.object({
                    P: v.pipe(v.number(), v.description('The ask price.')),
                    S: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The ask size in lots.'),
                    ),
                    p: v.pipe(v.number(), v.description('The bid price.')),
                    s: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The bid size in lots.'),
                    ),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                      ),
                    ),
                  }),
                  v.description(
                    'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                  ),
                ),
                lastTrade: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The condition code.'),
                        ),
                      ),
                      v.description(
                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                      ),
                    ),
                    ds: v.pipe(
                      v.string(),
                      v.description(
                        'The size of the trade including fractional shares, respresented as a string.',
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
                    s: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The size (volume) of the trade.'),
                    ),
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                      ),
                    ),
                    x: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                      ),
                    ),
                  }),
                  v.description(
                    'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                  ),
                ),
                min: v.pipe(
                  v.object({
                    av: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The accumulated volume.'),
                    ),
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    dav: v.pipe(
                      v.string(),
                      v.description(
                        'The accumulated volume including fractional shares, respresented as a string.',
                      ),
                    ),
                    dv: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The volume including fractional shares, respresented as a string.',
                        ),
                      ),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    n: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of transactions in the aggregate window.'),
                    ),
                    o: v.pipe(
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
                    t: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                      ),
                    ),
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description('The most recent minute bar for this ticker.'),
                ),
                prevDay: v.pipe(
                  v.object({
                    c: v.pipe(
                      v.number(),
                      v.description('The close price for the symbol in the given time period.'),
                    ),
                    h: v.pipe(
                      v.number(),
                      v.description('The highest price for the symbol in the given time period.'),
                    ),
                    l: v.pipe(
                      v.number(),
                      v.description('The lowest price for the symbol in the given time period.'),
                    ),
                    o: v.pipe(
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
                    v: v.pipe(
                      v.number(),
                      v.description('The trading volume of the symbol in the given time period.'),
                    ),
                    vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                  }),
                  v.description("The previous day's bar for this ticker."),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                todaysChange: v.pipe(
                  v.number(),
                  v.description('The value of the change from the previous day.'),
                ),
                todaysChangePerc: v.pipe(
                  v.number(),
                  v.description('The percentage change since the previous day.'),
                ),
                updated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last updated timestamp.'),
                ),
              }),
            ),
            v.description('Contains the requested snapshot data for the specified ticker.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      direction: v.picklist(['gainers', 'losers']),
      include_otc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        status: v.pipe(v.string(), v.description("The status of this request's response.")),
      }),
      v.partial(
        v.object({
          tickers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  day: v.pipe(
                    v.object({
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      dv: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The volume including fractional shares, respresented as a string.',
                          ),
                        ),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      o: v.pipe(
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
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                      vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                    }),
                    v.description('The most recent daily bar for this ticker.'),
                  ),
                  fmv: v.pipe(
                    v.number(),
                    v.description(
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    ),
                  ),
                  lastQuote: v.pipe(
                    v.object({
                      P: v.pipe(v.number(), v.description('The ask price.')),
                      S: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The ask size in lots.'),
                      ),
                      p: v.pipe(v.number(), v.description('The bid price.')),
                      s: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The bid size in lots.'),
                      ),
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        ),
                      ),
                    }),
                    v.description(
                      'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                    ),
                  ),
                  lastTrade: v.pipe(
                    v.object({
                      c: v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The condition code.'),
                          ),
                        ),
                        v.description(
                          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                        ),
                      ),
                      ds: v.pipe(
                        v.string(),
                        v.description(
                          'The size of the trade including fractional shares, respresented as a string.',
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
                      s: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The size (volume) of the trade.'),
                      ),
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        ),
                      ),
                      x: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        ),
                      ),
                    }),
                    v.description(
                      'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                    ),
                  ),
                  min: v.pipe(
                    v.object({
                      av: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The accumulated volume.'),
                      ),
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      dav: v.pipe(
                        v.string(),
                        v.description(
                          'The accumulated volume including fractional shares, respresented as a string.',
                        ),
                      ),
                      dv: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The volume including fractional shares, respresented as a string.',
                          ),
                        ),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      n: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of transactions in the aggregate window.'),
                      ),
                      o: v.pipe(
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
                      t: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                        ),
                      ),
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                      vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                    }),
                    v.description('The most recent minute bar for this ticker.'),
                  ),
                  prevDay: v.pipe(
                    v.object({
                      c: v.pipe(
                        v.number(),
                        v.description('The close price for the symbol in the given time period.'),
                      ),
                      h: v.pipe(
                        v.number(),
                        v.description('The highest price for the symbol in the given time period.'),
                      ),
                      l: v.pipe(
                        v.number(),
                        v.description('The lowest price for the symbol in the given time period.'),
                      ),
                      o: v.pipe(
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
                      v: v.pipe(
                        v.number(),
                        v.description('The trading volume of the symbol in the given time period.'),
                      ),
                      vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
                    }),
                    v.description("The previous day's bar for this ticker."),
                  ),
                  ticker: v.pipe(
                    v.string(),
                    v.description('The exchange symbol that this item is traded under.'),
                  ),
                  todaysChange: v.pipe(
                    v.number(),
                    v.description('The value of the change from the previous day.'),
                  ),
                  todaysChangePerc: v.pipe(
                    v.number(),
                    v.description('The percentage change since the previous day.'),
                  ),
                  updated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The last updated timestamp.'),
                  ),
                }),
              ),
            ),
            v.description('An array of snapshot data for the specified tickers.'),
          ),
        }),
      ),
    ]),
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
    v.object({
      ticker: v.string(),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timestampLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      reverse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.partial(
        v.object({
          db_latency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Latency in milliseconds for the query results from the database.'),
          ),
          results_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of results for this request.'),
          ),
          success: v.pipe(
            v.boolean(),
            v.description('Whether or not this query was executed successfully.'),
          ),
          ticker: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
        }),
      ),
      v.partial(
        v.object({
          results: v.array(
            v.intersect([
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                f: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                  ),
                ),
                q: v.pipe(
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
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  ),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  ),
                ),
                y: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                  ),
                ),
              }),
              v.object({
                P: v.pipe(v.number(), v.description('The ask price.')),
                S: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                  ),
                ),
                X: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  ),
                ),
                c: v.pipe(
                  v.array(
                    v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                  ),
                  v.description(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ),
                i: v.pipe(
                  v.array(
                    v.pipe(v.pipe(v.number(), v.integer()), v.description('The indicator code.\n')),
                  ),
                  v.description(
                    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                  ),
                ),
                p: v.pipe(v.number(), v.description('The bid price.')),
                s: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                  ),
                ),
                x: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  ),
                ),
                z: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                  ),
                ),
              }),
            ]),
          ),
        }),
      ),
    ]),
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
    v.object({
      ticker: v.string(),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timestampLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      reverse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.partial(
        v.object({
          db_latency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Latency in milliseconds for the query results from the database.'),
          ),
          results_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of results for this request.'),
          ),
          success: v.pipe(
            v.boolean(),
            v.description('Whether or not this query was executed successfully.'),
          ),
          ticker: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
        }),
      ),
      v.partial(
        v.object({
          results: v.array(
            v.intersect([
              v.object({
                T: v.pipe(
                  v.string(),
                  v.description('The exchange symbol that this item is traded under.'),
                ),
                f: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                  ),
                ),
                q: v.pipe(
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
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  ),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  ),
                ),
                y: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                  ),
                ),
              }),
              v.object({
                c: v.pipe(
                  v.array(
                    v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                  ),
                  v.description(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ),
                e: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The trade correction indicator.\n'),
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
                r: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The ID for the Trade Reporting Facility where the trade took place.\n',
                  ),
                ),
                s: v.pipe(
                  v.number(),
                  v.description('The size of a trade (also known as volume).\n'),
                ),
                x: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  ),
                ),
                z: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                  ),
                ),
              }),
            ]),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
