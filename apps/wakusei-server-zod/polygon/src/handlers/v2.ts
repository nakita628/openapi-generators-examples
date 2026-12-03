import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ date: z.string(), adjusted: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
  .input(z.object({ date: z.string(), adjusted: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
    z.object({
      date: z.string(),
      adjusted: z.stringbool().exactOptional(),
      include_otc: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              otc: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                })
                .exactOptional(),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
  .input(z.object({ cryptoTicker: z.string(), adjusted: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the end of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
    z.object({
      cryptoTicker: z.string(),
      multiplier: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: z.string(),
      to: z.string(),
      adjusted: z.stringbool().exactOptional(),
      sort: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
  .input(z.object({ forexTicker: z.string(), adjusted: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
    z.object({
      forexTicker: z.string(),
      multiplier: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: z.string(),
      to: z.string(),
      adjusted: z.stringbool().exactOptional(),
      sort: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
  .input(z.object({ indicesTicker: z.string() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close value for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest value for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest value for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open value for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
    z.object({
      indicesTicker: z.string(),
      multiplier: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: z.string(),
      to: z.string(),
      sort: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              c: z
                .number()
                .meta({ description: 'The close value for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest value for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest value for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open value for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
  .input(z.object({ optionsTicker: z.string(), adjusted: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
    z.object({
      optionsTicker: z.string(),
      multiplier: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: z.string(),
      to: z.string(),
      adjusted: z.stringbool().exactOptional(),
      sort: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
  .input(z.object({ stocksTicker: z.string(), adjusted: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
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
    z.object({
      stocksTicker: z.string(),
      multiplier: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
      from: z.string(),
      to: z.string(),
      adjusted: z.stringbool().exactOptional(),
      sort: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
          }),
          z.object({
            adjusted: z
              .boolean()
              .meta({ description: 'Whether or not this response was adjusted for splits.' }),
            queryCount: z
              .int()
              .meta({
                description:
                  'The number of aggregates (minute or day) used to generate the response.',
              }),
            request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
            resultsCount: z
              .int()
              .meta({ description: 'The total number of results for this request.' }),
            status: z.string().meta({ description: "The status of this request's response." }),
          }),
        ),
        z.object({
          results: z
            .array(
              z.object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' })
                  .exactOptional(),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z
                  .number()
                  .meta({ description: 'The volume weighted average price.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An array of results containing the requested data.' })
            .exactOptional(),
        }),
      ),
      z.object({
        next_url: z
          .string()
          .meta({
            description: 'If present, this value can be used to fetch the next page of data.',
          })
          .exactOptional(),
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
  .input(z.object({ stocksTicker: z.string() }))
  .output(
    z.object({
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .object({
          P: z.number().meta({ description: 'The ask price.' }).exactOptional(),
          S: z
            .int()
            .meta({
              description:
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            })
            .exactOptional(),
          T: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          X: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            })
            .exactOptional(),
          c: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          f: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            })
            .exactOptional(),
          i: z
            .array(z.int32().meta({ description: 'The indicator code.' }))
            .meta({
              description:
                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
            })
            .exactOptional(),
          p: z.number().meta({ description: 'The bid price.' }).exactOptional(),
          q: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            }),
          s: z
            .int()
            .meta({
              description:
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            })
            .exactOptional(),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            })
            .exactOptional(),
          y: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
          z: z
            .int()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            })
            .exactOptional(),
        })
        .exactOptional(),
      status: z.string().meta({ description: "The status of this request's response." }),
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
  .input(z.object({ optionsTicker: z.string() }))
  .output(
    z.object({
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .object({
          T: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          c: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          e: z.int().meta({ description: 'The trade correction indicator.' }).exactOptional(),
          f: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            })
            .exactOptional(),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            }),
          q: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            }),
          r: z
            .int()
            .meta({
              description: 'The ID for the Trade Reporting Facility where the trade took place.',
            })
            .exactOptional(),
          s: z
            .number()
            .meta({ description: 'The size of a trade (also known as volume).' })
            .exactOptional(),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          y: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
          z: z
            .int()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            })
            .exactOptional(),
        })
        .exactOptional(),
      status: z.string().meta({ description: "The status of this request's response." }),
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
  .input(z.object({ stocksTicker: z.string() }))
  .output(
    z.object({
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .object({
          T: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          c: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          ds: z
            .string()
            .meta({
              description:
                'The size of the trade including the fractional component. This is represented as a decimal string.',
            }),
          e: z.int().meta({ description: 'The trade correction indicator.' }).exactOptional(),
          f: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            })
            .exactOptional(),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            }),
          q: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            }),
          r: z
            .int()
            .meta({
              description: 'The ID for the Trade Reporting Facility where the trade took place.',
            })
            .exactOptional(),
          s: z
            .number()
            .meta({ description: 'The size of a trade (also known as volume).' })
            .exactOptional(),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          y: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
          z: z
            .int()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            })
            .exactOptional(),
        })
        .exactOptional(),
      status: z.string().meta({ description: "The status of this request's response." }),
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
    z.object({
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
      published_utc: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      'ticker.gte': z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
      'ticker.gt': z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
      'ticker.lte': z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
      'ticker.lt': z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
      'published_utc.gte': z
        .union([z.iso.datetime({ offset: true }), z.iso.date()])
        .exactOptional(),
      'published_utc.gt': z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      'published_utc.lte': z
        .union([z.iso.datetime({ offset: true }), z.iso.date()])
        .exactOptional(),
      'published_utc.lt': z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .default('desc')
        .meta({ examples: ['asc'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z
        .literal('published_utc')
        .default('published_utc')
        .meta({ examples: ['published_utc'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z
        .int()
        .meta({ description: 'The total number of results for this request.' })
        .exactOptional(),
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
        .exactOptional(),
      request_id: z
        .string()
        .meta({ description: 'A request id assigned by the server.' })
        .exactOptional(),
      results: z
        .array(
          z.object({
            amp_url: z
              .string()
              .meta({ description: 'The mobile friendly Accelerated Mobile Page (AMP) URL.' })
              .exactOptional(),
            article_url: z.string().meta({ description: 'A link to the news article.' }),
            author: z.string().meta({ description: "The article's author." }),
            description: z
              .string()
              .meta({ description: 'A description of the article.' })
              .exactOptional(),
            id: z.string().meta({ description: 'Unique identifier for the article.' }),
            image_url: z.string().meta({ description: "The article's image URL." }).exactOptional(),
            insights: z
              .array(
                z.object({
                  sentiment: z
                    .enum(['positive', 'neutral', 'negative'])
                    .meta({ description: 'The sentiment of the insight.' }),
                  sentiment_reasoning: z
                    .string()
                    .meta({ description: 'The reasoning behind the sentiment.' }),
                  ticker: z
                    .string()
                    .meta({ description: 'The ticker symbol associated with the insight.' }),
                }),
              )
              .meta({ description: 'The insights related to the article.' })
              .exactOptional(),
            keywords: z
              .array(z.string())
              .meta({
                description:
                  'The keywords associated with the article (which will vary depending on\nthe publishing source).',
              })
              .exactOptional(),
            published_utc: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
              }),
            publisher: z
              .object({
                favicon_url: z
                  .string()
                  .meta({ description: "The publisher's homepage favicon URL." })
                  .exactOptional(),
                homepage_url: z.string().meta({ description: "The publisher's homepage URL." }),
                logo_url: z.string().meta({ description: "The publisher's logo URL." }),
                name: z.string().meta({ description: "The publisher's name." }),
              })
              .meta({
                description:
                  "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
              }),
            tickers: z
              .array(
                z
                  .string()
                  .meta({ description: 'The exchange symbol that this item is traded under.' }),
              )
              .meta({ description: 'The ticker symbols associated with the article.' }),
            title: z.string().meta({ description: 'The title of the news article.' }),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: "The status of this request's response." })
        .exactOptional(),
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
    z.object({
      tickers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        tickers: z
          .array(
            z.object({
              day: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent daily bar for this ticker.' }),
              fmv: z
                .number()
                .meta({
                  description:
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                })
                .exactOptional(),
              lastTrade: z
                .object({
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
                  s: z.number().meta({ description: 'The size (volume) of the trade.' }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                    }),
                  x: z
                    .int()
                    .meta({
                      description:
                        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                    }),
                })
                .meta({ description: 'The most recent trade for this ticker.' }),
              min: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent minute bar for this ticker.' }),
              prevDay: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: "The previous day's bar for this ticker." }),
              ticker: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              todaysChange: z
                .number()
                .meta({ description: 'The value of the change from the previous day.' }),
              todaysChangePerc: z
                .number()
                .meta({ description: 'The percentage change since the previous day.' }),
              updated: z.int().meta({ description: 'The last updated timestamp.' }),
            }),
          )
          .meta({ description: 'An array of snapshot data for the specified tickers.' })
          .exactOptional(),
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
  .input(z.object({ ticker: z.string() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
        z.object({
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        }),
      ),
      z.object({
        ticker: z
          .object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent daily bar for this ticker.' }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastTrade: z
              .object({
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
                s: z.number().meta({ description: 'The size (volume) of the trade.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                  }),
              })
              .meta({ description: 'The most recent trade for this ticker.' }),
            min: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' }),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: "The previous day's bar for this ticker." }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' }),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          })
          .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
          .exactOptional(),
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
  .input(z.object({ ticker: z.string() }))
  .output(
    z.intersection(
      z.string().meta({ description: "The status of this request's response." }),
      z.object({
        data: z
          .object({
            askCount: z
              .number()
              .meta({ description: 'The combined total number of asks in the book.' }),
            asks: z.array(
              z.object({
                p: z.number().meta({ description: 'The price of this book level.' }),
                x: z
                  .object({})
                  .meta({
                    description:
                      'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                  }),
              }),
            ),
            bidCount: z
              .number()
              .meta({ description: 'The combined total number of bids in the book.' }),
            bids: z.array(
              z.object({
                p: z.number().meta({ description: 'The price of this book level.' }),
                x: z
                  .object({})
                  .meta({
                    description:
                      'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                  }),
              }),
            ),
            spread: z
              .number()
              .meta({
                description:
                  'The difference between the best bid and the best ask price across exchanges.',
              }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          })
          .exactOptional(),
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
  .input(z.object({ direction: z.enum(['gainers', 'losers']) }))
  .output(
    z.intersection(
      z.string().meta({ description: "The status of this request's response." }),
      z.object({
        tickers: z
          .array(
            z.object({
              day: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent daily bar for this ticker.' }),
              fmv: z
                .number()
                .meta({
                  description:
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                })
                .exactOptional(),
              lastTrade: z
                .object({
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
                  s: z.number().meta({ description: 'The size (volume) of the trade.' }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                    }),
                  x: z
                    .int()
                    .meta({
                      description:
                        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                    }),
                })
                .meta({ description: 'The most recent trade for this ticker.' }),
              min: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent minute bar for this ticker.' }),
              prevDay: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: "The previous day's bar for this ticker." }),
              ticker: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              todaysChange: z
                .number()
                .meta({ description: 'The value of the change from the previous day.' }),
              todaysChangePerc: z
                .number()
                .meta({ description: 'The percentage change since the previous day.' }),
              updated: z.int().meta({ description: 'The last updated timestamp.' }),
            }),
          )
          .meta({ description: 'An array of snapshot data for the specified tickers.' })
          .exactOptional(),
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
    z.object({
      tickers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        tickers: z
          .array(
            z.object({
              day: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                })
                .meta({
                  description:
                    'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                }),
              fmv: z
                .number()
                .meta({
                  description:
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                })
                .exactOptional(),
              lastQuote: z
                .object({
                  a: z.number().meta({ description: 'The ask price.' }),
                  b: z.number().meta({ description: 'The bid price.' }),
                  t: z
                    .int()
                    .meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
                  x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
                })
                .meta({ description: 'The most recent quote for this ticker.' }),
              min: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' })
                    .exactOptional(),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    })
                    .exactOptional(),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The most recent minute bar for this ticker.' }),
              prevDay: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({
                  description:
                    "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                }),
              ticker: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              todaysChange: z
                .number()
                .meta({ description: 'The value of the change from the previous day.' }),
              todaysChangePerc: z
                .number()
                .meta({ description: 'The percentage change since the previous day.' }),
              updated: z.int().meta({ description: 'The last updated timestamp.' }),
            }),
          )
          .meta({ description: 'An array of snapshot data for the specified tickers.' })
          .exactOptional(),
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
  .input(z.object({ ticker: z.string() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
        z.object({
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        }),
      ),
      z.object({
        ticker: z
          .object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
              })
              .meta({
                description:
                  'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastQuote: z
              .object({
                a: z.number().meta({ description: 'The ask price.' }),
                b: z.number().meta({ description: 'The bid price.' }),
                t: z
                  .int()
                  .meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
                x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
              })
              .meta({ description: 'The most recent quote for this ticker.' }),
            min: z
              .object({
                c: z
                  .number()
                  .meta({ description: 'The close price for the symbol in the given time period.' })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  })
                  .exactOptional(),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  })
                  .exactOptional(),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' })
                  .exactOptional(),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' }),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({
                description:
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' }),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          })
          .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
          .exactOptional(),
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
  .input(z.object({ direction: z.enum(['gainers', 'losers']) }))
  .output(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        tickers: z
          .array(
            z.object({
              day: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                })
                .meta({
                  description:
                    'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                }),
              fmv: z
                .number()
                .meta({
                  description:
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                })
                .exactOptional(),
              lastQuote: z
                .object({
                  a: z.number().meta({ description: 'The ask price.' }),
                  b: z.number().meta({ description: 'The bid price.' }),
                  t: z
                    .int()
                    .meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
                  x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
                })
                .meta({ description: 'The most recent quote for this ticker.' }),
              min: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' })
                    .exactOptional(),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    })
                    .exactOptional(),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    })
                    .exactOptional(),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The most recent minute bar for this ticker.' }),
              prevDay: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({
                  description:
                    "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                }),
              ticker: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              todaysChange: z
                .number()
                .meta({ description: 'The value of the change from the previous day.' }),
              todaysChangePerc: z
                .number()
                .meta({ description: 'The percentage change since the previous day.' }),
              updated: z.int().meta({ description: 'The last updated timestamp.' }),
            }),
          )
          .meta({ description: 'An array of snapshot data for the specified tickers.' })
          .exactOptional(),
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
    z.object({
      tickers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_otc: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        count: z
          .int()
          .meta({ description: 'The total number of results for this request.' })
          .exactOptional(),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        tickers: z
          .array(
            z.object({
              day: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  dv: z
                    .string()
                    .meta({
                      description:
                        'The volume including fractional shares, respresented as a string.',
                    })
                    .exactOptional(),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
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
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent daily bar for this ticker.' })
                .exactOptional(),
              fmv: z
                .number()
                .meta({
                  description:
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                })
                .exactOptional(),
              lastQuote: z
                .object({
                  P: z.number().meta({ description: 'The ask price.' }),
                  S: z.int().meta({ description: 'The ask size in lots.' }),
                  p: z.number().meta({ description: 'The bid price.' }),
                  s: z.int().meta({ description: 'The bid size in lots.' }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                })
                .meta({
                  description:
                    'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                })
                .exactOptional(),
              lastTrade: z
                .object({
                  c: z
                    .array(z.int().meta({ description: 'The condition code.' }))
                    .meta({
                      description:
                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                    }),
                  ds: z
                    .string()
                    .meta({
                      description:
                        'The size of the trade including fractional shares, respresented as a string.',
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
                  s: z.int().meta({ description: 'The size (volume) of the trade.' }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                  x: z
                    .int()
                    .meta({
                      description:
                        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    }),
                })
                .meta({
                  description:
                    'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                })
                .exactOptional(),
              min: z
                .object({
                  av: z.int().meta({ description: 'The accumulated volume.' }),
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  dav: z
                    .string()
                    .meta({
                      description:
                        'The accumulated volume including fractional shares, respresented as a string.',
                    }),
                  dv: z
                    .string()
                    .meta({
                      description:
                        'The volume including fractional shares, respresented as a string.',
                    })
                    .exactOptional(),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .number()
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
                    .int()
                    .meta({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent minute bar for this ticker.' })
                .exactOptional(),
              prevDay: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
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
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: "The previous day's bar for this ticker." })
                .exactOptional(),
              ticker: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' })
                .exactOptional(),
              todaysChange: z
                .number()
                .meta({ description: 'The value of the change from the previous day.' })
                .exactOptional(),
              todaysChangePerc: z
                .number()
                .meta({ description: 'The percentage change since the previous day.' })
                .exactOptional(),
              updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
            }),
          )
          .meta({ description: 'An array of snapshot data for the specified tickers.' })
          .exactOptional(),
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
  .input(z.object({ stocksTicker: z.string() }))
  .output(
    z.intersection(
      z.intersection(
        z.object({
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
        z.object({
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        }),
      ),
      z.object({
        ticker: z
          .object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                dv: z
                  .string()
                  .meta({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent daily bar for this ticker.' })
              .exactOptional(),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastQuote: z
              .object({
                P: z.number().meta({ description: 'The ask price.' }),
                S: z.int().meta({ description: 'The ask size in lots.' }),
                p: z.number().meta({ description: 'The bid price.' }),
                s: z.int().meta({ description: 'The bid size in lots.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
              })
              .meta({
                description:
                  'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              })
              .exactOptional(),
            lastTrade: z
              .object({
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  }),
                ds: z
                  .string()
                  .meta({
                    description:
                      'The size of the trade including fractional shares, respresented as a string.',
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
                s: z.int().meta({ description: 'The size (volume) of the trade.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
              })
              .meta({
                description:
                  'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              })
              .exactOptional(),
            min: z
              .object({
                av: z.int().meta({ description: 'The accumulated volume.' }),
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                dav: z
                  .string()
                  .meta({
                    description:
                      'The accumulated volume including fractional shares, respresented as a string.',
                  }),
                dv: z
                  .string()
                  .meta({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' })
              .exactOptional(),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: "The previous day's bar for this ticker." })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' })
              .exactOptional(),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' })
              .exactOptional(),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' })
              .exactOptional(),
            updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
          })
          .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
          .exactOptional(),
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
    z.object({
      direction: z.enum(['gainers', 'losers']),
      include_otc: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        tickers: z
          .array(
            z.object({
              day: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  dv: z
                    .string()
                    .meta({
                      description:
                        'The volume including fractional shares, respresented as a string.',
                    })
                    .exactOptional(),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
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
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent daily bar for this ticker.' })
                .exactOptional(),
              fmv: z
                .number()
                .meta({
                  description:
                    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                })
                .exactOptional(),
              lastQuote: z
                .object({
                  P: z.number().meta({ description: 'The ask price.' }),
                  S: z.int().meta({ description: 'The ask size in lots.' }),
                  p: z.number().meta({ description: 'The bid price.' }),
                  s: z.int().meta({ description: 'The bid size in lots.' }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                })
                .meta({
                  description:
                    'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                })
                .exactOptional(),
              lastTrade: z
                .object({
                  c: z
                    .array(z.int().meta({ description: 'The condition code.' }))
                    .meta({
                      description:
                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                    }),
                  ds: z
                    .string()
                    .meta({
                      description:
                        'The size of the trade including fractional shares, respresented as a string.',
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
                  s: z.int().meta({ description: 'The size (volume) of the trade.' }),
                  t: z
                    .int()
                    .meta({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                  x: z
                    .int()
                    .meta({
                      description:
                        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    }),
                })
                .meta({
                  description:
                    'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                })
                .exactOptional(),
              min: z
                .object({
                  av: z.int().meta({ description: 'The accumulated volume.' }),
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  dav: z
                    .string()
                    .meta({
                      description:
                        'The accumulated volume including fractional shares, respresented as a string.',
                    }),
                  dv: z
                    .string()
                    .meta({
                      description:
                        'The volume including fractional shares, respresented as a string.',
                    })
                    .exactOptional(),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .number()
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
                    .int()
                    .meta({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: 'The most recent minute bar for this ticker.' })
                .exactOptional(),
              prevDay: z
                .object({
                  c: z
                    .number()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .number()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .number()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  o: z
                    .number()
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
                  v: z
                    .number()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.number().meta({ description: 'The volume weighted average price.' }),
                })
                .meta({ description: "The previous day's bar for this ticker." })
                .exactOptional(),
              ticker: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' })
                .exactOptional(),
              todaysChange: z
                .number()
                .meta({ description: 'The value of the change from the previous day.' })
                .exactOptional(),
              todaysChangePerc: z
                .number()
                .meta({ description: 'The percentage change since the previous day.' })
                .exactOptional(),
              updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
            }),
          )
          .meta({ description: 'An array of snapshot data for the specified tickers.' })
          .exactOptional(),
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
    z.object({
      ticker: z.string(),
      date: z.iso.date(),
      timestamp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timestampLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      reverse: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        db_latency: z
          .int()
          .meta({ description: 'Latency in milliseconds for the query results from the database.' })
          .exactOptional(),
        results_count: z
          .int()
          .meta({ description: 'The total number of results for this request.' })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Whether or not this query was executed successfully.' })
          .exactOptional(),
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
      }),
      z.object({
        results: z
          .array(
            z.intersection(
              z.object({
                T: z
                  .string()
                  .meta({ description: 'The exchange symbol that this item is traded under.' }),
                f: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                  }),
                q: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
                y: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                  }),
              }),
              z.object({
                P: z.number().meta({ description: 'The ask price.' }),
                S: z
                  .int()
                  .meta({
                    description:
                      'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                  }),
                X: z
                  .int()
                  .meta({
                    description:
                      'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  }),
                i: z
                  .array(z.int().meta({ description: 'The indicator code.\n' }))
                  .meta({
                    description:
                      'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                  }),
                p: z.number().meta({ description: 'The bid price.' }),
                s: z
                  .int()
                  .meta({
                    description:
                      'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                z: z
                  .int()
                  .meta({
                    description:
                      'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                  }),
              }),
            ),
          )
          .exactOptional(),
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
    z.object({
      ticker: z.string(),
      date: z.iso.date(),
      timestamp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timestampLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      reverse: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        db_latency: z
          .int()
          .meta({ description: 'Latency in milliseconds for the query results from the database.' })
          .exactOptional(),
        results_count: z
          .int()
          .meta({ description: 'The total number of results for this request.' })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Whether or not this query was executed successfully.' })
          .exactOptional(),
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
      }),
      z.object({
        results: z
          .array(
            z.intersection(
              z.object({
                T: z
                  .string()
                  .meta({ description: 'The exchange symbol that this item is traded under.' }),
                f: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                  }),
                q: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
                y: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                  }),
              }),
              z.object({
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  }),
                e: z.int().meta({ description: 'The trade correction indicator.\n' }),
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
                r: z
                  .int()
                  .meta({
                    description:
                      'The ID for the Trade Reporting Facility where the trade took place.\n',
                  }),
                s: z
                  .number()
                  .meta({ description: 'The size of a trade (also known as volume).\n' }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                z: z
                  .int()
                  .meta({
                    description:
                      'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                  }),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
