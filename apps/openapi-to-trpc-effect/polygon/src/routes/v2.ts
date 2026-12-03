import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AggsGroupedLocaleGlobalMarketCryptoDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String, adjusted: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the end of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsGroupedLocaleGlobalMarketFxDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String, adjusted: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the end of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsGroupedLocaleUsMarketStocksDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
          include_otc: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  otc: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    }),
                  ),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the end of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerCryptoTickerPrev: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoTicker: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the end of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoTicker: Schema.String,
          multiplier: Schema.Number.check(Schema.isInt()),
          timespan: Schema.Literals([
            'second',
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]),
          from: Schema.String,
          to: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerForexTickerPrev: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ forexTicker: Schema.String, adjusted: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerForexTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forexTicker: Schema.String,
          multiplier: Schema.Number.check(Schema.isInt()),
          timespan: Schema.Literals([
            'second',
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]),
          from: Schema.String,
          to: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerIndicesTickerPrev: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close value for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest value for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest value for the symbol in the given time period.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open value for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indicesTicker: Schema.String,
          multiplier: Schema.Number.check(Schema.isInt()),
          timespan: Schema.Literals([
            'second',
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]),
          from: Schema.String,
          to: Schema.String,
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close value for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest value for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest value for the symbol in the given time period.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open value for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerOptionsTickerPrev: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          multiplier: Schema.Number.check(Schema.isInt()),
          timespan: Schema.Literals([
            'second',
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]),
          from: Schema.String,
          to: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerStocksTickerPrev: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stocksTicker: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  T: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stocksTicker: Schema.String,
          multiplier: Schema.Number.check(Schema.isInt()),
          timespan: Schema.Literals([
            'second',
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]),
          from: Schema.String,
          to: Schema.String,
          adjusted: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ticker: Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          }).fields,
          ...Schema.Struct({
            adjusted: Schema.Boolean.annotate({
              description: 'Whether or not this response was adjusted for splits.',
            }),
            queryCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
            resultsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  otc: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    }),
                  ),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                  ),
                }),
              ).annotate({ description: 'An array of results containing the requested data.' }),
            ),
          }).fields,
          ...Schema.Struct({
            next_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'If present, this value can be used to fetch the next page of data.',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastNbboStocksTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stocksTicker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.optionalKey(
            Schema.Struct({
              P: Schema.optionalKey(Schema.Number.annotate({ description: 'The ask price.' })),
              S: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                }),
              ),
              T: Schema.String.annotate({
                description: 'The exchange symbol that this item is traded under.',
              }),
              X: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              ),
              c: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The condition code.',
                  }),
                ).annotate({
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
              ),
              f: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                }),
              ),
              i: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The indicator code.',
                  }),
                ).annotate({
                  description:
                    'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
                }),
              ),
              p: Schema.optionalKey(Schema.Number.annotate({ description: 'The bid price.' })),
              q: Schema.Union([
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
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                }),
              s: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                }),
              ),
              t: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
              x: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              ),
              y: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              }),
              z: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                }),
              ),
            }),
          ),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastTradeOptionsTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.optionalKey(
            Schema.Struct({
              T: Schema.String.annotate({
                description: 'The exchange symbol that this item is traded under.',
              }),
              c: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The condition code.',
                  }),
                ).annotate({
                  description:
                    'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                }),
              ),
              e: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The trade correction indicator.',
                }),
              ),
              f: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                }),
              ),
              i: Schema.String.annotate({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
              }),
              p: Schema.Number.annotate({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              }),
              q: Schema.Union([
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
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                }),
              r: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The ID for the Trade Reporting Facility where the trade took place.',
                }),
              ),
              s: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The size of a trade (also known as volume).',
                }),
              ),
              t: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
              x: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
              y: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              }),
              z: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                }),
              ),
            }),
          ),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastTradeStocksTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stocksTicker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.optionalKey(
            Schema.Struct({
              T: Schema.String.annotate({
                description: 'The exchange symbol that this item is traded under.',
              }),
              c: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The condition code.',
                  }),
                ).annotate({
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
              ),
              ds: Schema.String.annotate({
                description:
                  'The size of the trade including the fractional component. This is represented as a decimal string.',
              }),
              e: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The trade correction indicator.',
                }),
              ),
              f: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                }),
              ),
              i: Schema.String.annotate({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
              }),
              p: Schema.Number.annotate({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              }),
              q: Schema.Union([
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
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                }),
              r: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The ID for the Trade Reporting Facility where the trade took place.',
                }),
              ),
              s: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The size of a trade (also known as volume).',
                }),
              ),
              t: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
              x: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
              y: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              }),
              z: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                }),
              ),
            }),
          ),
          status: Schema.String.annotate({ description: "The status of this request's response." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReferenceNews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          ),
          published_utc: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          'ticker.gte': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          ),
          'ticker.gt': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          ),
          'ticker.lte': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          ),
          'ticker.lt': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The exchange symbol that this item is traded under.',
            }),
          ),
          'published_utc.gte': Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          'published_utc.gt': Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          'published_utc.lte': Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          'published_utc.lt': Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('published_utc')
            .pipe(Schema.withDecodingDefault(Effect.succeed('published_utc')))
            .annotate({ jsonSchemaExamples: ['published_utc'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of results for this request.',
            }),
          ),
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page of data.',
            }),
          ),
          request_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'A request id assigned by the server.' }),
          ),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amp_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The mobile friendly Accelerated Mobile Page (AMP) URL.',
                  }),
                ),
                article_url: Schema.String.annotate({ description: 'A link to the news article.' }),
                author: Schema.String.annotate({ description: "The article's author." }),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A description of the article.' }),
                ),
                id: Schema.String.annotate({ description: 'Unique identifier for the article.' }),
                image_url: Schema.optionalKey(
                  Schema.String.annotate({ description: "The article's image URL." }),
                ),
                insights: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      sentiment: Schema.Literals(['positive', 'neutral', 'negative']).annotate({
                        description: 'The sentiment of the insight.',
                      }),
                      sentiment_reasoning: Schema.String.annotate({
                        description: 'The reasoning behind the sentiment.',
                      }),
                      ticker: Schema.String.annotate({
                        description: 'The ticker symbol associated with the insight.',
                      }),
                    }),
                  ).annotate({ description: 'The insights related to the article.' }),
                ),
                keywords: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The keywords associated with the article (which will vary depending on\nthe publishing source).',
                  }),
                ),
                published_utc: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
                }),
                publisher: Schema.Struct({
                  favicon_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The publisher's homepage favicon URL.",
                    }),
                  ),
                  homepage_url: Schema.String.annotate({
                    description: "The publisher's homepage URL.",
                  }),
                  logo_url: Schema.String.annotate({ description: "The publisher's logo URL." }),
                  name: Schema.String.annotate({ description: "The publisher's name." }),
                }).annotate({
                  description:
                    "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
                }),
                tickers: Schema.Array(
                  Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                ).annotate({ description: 'The ticker symbols associated with the article.' }),
                title: Schema.String.annotate({ description: 'The title of the news article.' }),
              }),
            ).annotate({ description: 'An array of results containing the requested data.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: "The status of this request's response." }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tickers: Schema.optionalKey(Schema.Array(Schema.String)) }),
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
            tickers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  day: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({ description: 'The most recent daily bar for this ticker.' }),
                  fmv: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    }),
                  ),
                  lastTrade: Schema.Struct({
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
                    s: Schema.Number.annotate({ description: 'The size (volume) of the trade.' }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                    }),
                  }).annotate({ description: 'The most recent trade for this ticker.' }),
                  min: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                  prevDay: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({ description: "The previous day's bar for this ticker." }),
                  ticker: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  todaysChange: Schema.Number.annotate({
                    description: 'The value of the change from the previous day.',
                  }),
                  todaysChangePerc: Schema.Number.annotate({
                    description: 'The percentage change since the previous day.',
                  }),
                  updated: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The last updated timestamp.',
                  }),
                }),
              ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
          }).fields,
          ...Schema.Struct({
            ticker: Schema.optionalKey(
              Schema.Struct({
                day: Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                }).annotate({ description: 'The most recent daily bar for this ticker.' }),
                fmv: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  }),
                ),
                lastTrade: Schema.Struct({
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
                  s: Schema.Number.annotate({ description: 'The size (volume) of the trade.' }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                  }),
                  x: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                  }),
                }).annotate({ description: 'The most recent trade for this ticker.' }),
                min: Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  n: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of transactions in the aggregate window.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                prevDay: Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                }).annotate({ description: "The previous day's bar for this ticker." }),
                ticker: Schema.String.annotate({
                  description: 'The exchange symbol that this item is traded under.',
                }),
                todaysChange: Schema.Number.annotate({
                  description: 'The value of the change from the previous day.',
                }),
                todaysChangePerc: Schema.Number.annotate({
                  description: 'The percentage change since the previous day.',
                }),
                updated: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The last updated timestamp.',
                }),
              }).annotate({
                description: 'Contains the requested snapshot data for the specified ticker.',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: "The status of this request's response." }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                data: Schema.optionalKey(
                  Schema.Struct({
                    askCount: Schema.Number.annotate({
                      description: 'The combined total number of asks in the book.',
                    }),
                    asks: Schema.Array(
                      Schema.Struct({
                        p: Schema.Number.annotate({ description: 'The price of this book level.' }),
                        x: Schema.Struct({}).annotate({
                          description:
                            'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                        }),
                      }),
                    ),
                    bidCount: Schema.Number.annotate({
                      description: 'The combined total number of bids in the book.',
                    }),
                    bids: Schema.Array(
                      Schema.Struct({
                        p: Schema.Number.annotate({ description: 'The price of this book level.' }),
                        x: Schema.Struct({}).annotate({
                          description:
                            'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                        }),
                      }),
                    ),
                    spread: Schema.Number.annotate({
                      description:
                        'The difference between the best bid and the best ask price across exchanges.',
                    }),
                    ticker: Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                    updated: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The last updated timestamp.',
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
  getV2SnapshotLocaleGlobalMarketsCryptoDirection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ direction: Schema.Literals(['gainers', 'losers']) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: "The status of this request's response." }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                tickers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      day: Schema.Struct({
                        c: Schema.Number.annotate({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                        h: Schema.Number.annotate({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                        l: Schema.Number.annotate({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                        o: Schema.Number.annotate({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                        v: Schema.Number.annotate({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                        vw: Schema.Number.annotate({
                          description: 'The volume weighted average price.',
                        }),
                      }).annotate({ description: 'The most recent daily bar for this ticker.' }),
                      fmv: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                        }),
                      ),
                      lastTrade: Schema.Struct({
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
                          description: 'The size (volume) of the trade.',
                        }),
                        t: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                        }),
                        x: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                        }),
                      }).annotate({ description: 'The most recent trade for this ticker.' }),
                      min: Schema.Struct({
                        c: Schema.Number.annotate({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                        h: Schema.Number.annotate({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                        l: Schema.Number.annotate({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                        n: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of transactions in the aggregate window.',
                        }),
                        o: Schema.Number.annotate({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                        t: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The Unix millisecond timestamp for the start of the aggregate window.',
                        }),
                        v: Schema.Number.annotate({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                        vw: Schema.Number.annotate({
                          description: 'The volume weighted average price.',
                        }),
                      }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                      prevDay: Schema.Struct({
                        c: Schema.Number.annotate({
                          description: 'The close price for the symbol in the given time period.',
                        }),
                        h: Schema.Number.annotate({
                          description: 'The highest price for the symbol in the given time period.',
                        }),
                        l: Schema.Number.annotate({
                          description: 'The lowest price for the symbol in the given time period.',
                        }),
                        o: Schema.Number.annotate({
                          description: 'The open price for the symbol in the given time period.',
                        }),
                        v: Schema.Number.annotate({
                          description: 'The trading volume of the symbol in the given time period.',
                        }),
                        vw: Schema.Number.annotate({
                          description: 'The volume weighted average price.',
                        }),
                      }).annotate({ description: "The previous day's bar for this ticker." }),
                      ticker: Schema.String.annotate({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                      todaysChange: Schema.Number.annotate({
                        description: 'The value of the change from the previous day.',
                      }),
                      todaysChangePerc: Schema.Number.annotate({
                        description: 'The percentage change since the previous day.',
                      }),
                      updated: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The last updated timestamp.',
                      }),
                    }),
                  ).annotate({
                    description: 'An array of snapshot data for the specified tickers.',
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
  getV2SnapshotLocaleGlobalMarketsForexTickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tickers: Schema.optionalKey(Schema.Array(Schema.String)) }),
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
            tickers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  day: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  }).annotate({
                    description:
                      'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                  }),
                  fmv: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    }),
                  ),
                  lastQuote: Schema.Struct({
                    a: Schema.Number.annotate({ description: 'The ask price.' }),
                    b: Schema.Number.annotate({ description: 'The bid price.' }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The millisecond accuracy timestamp of the quote.',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The exchange ID on which this quote happened.',
                    }),
                  }).annotate({ description: 'The most recent quote for this ticker.' }),
                  min: Schema.Struct({
                    c: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                    ),
                    h: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                    ),
                    l: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                    ),
                    n: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                    ),
                    o: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                    ),
                    t: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                      }),
                    ),
                    v: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                    ),
                  }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                  prevDay: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({
                    description:
                      "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                  }),
                  ticker: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  todaysChange: Schema.Number.annotate({
                    description: 'The value of the change from the previous day.',
                  }),
                  todaysChangePerc: Schema.Number.annotate({
                    description: 'The percentage change since the previous day.',
                  }),
                  updated: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The last updated timestamp.',
                  }),
                }),
              ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexTickersTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
          }).fields,
          ...Schema.Struct({
            ticker: Schema.optionalKey(
              Schema.Struct({
                day: Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                }).annotate({
                  description:
                    'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                }),
                fmv: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  }),
                ),
                lastQuote: Schema.Struct({
                  a: Schema.Number.annotate({ description: 'The ask price.' }),
                  b: Schema.Number.annotate({ description: 'The bid price.' }),
                  t: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The millisecond accuracy timestamp of the quote.',
                  }),
                  x: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The exchange ID on which this quote happened.',
                  }),
                }).annotate({ description: 'The most recent quote for this ticker.' }),
                min: Schema.Struct({
                  c: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  ),
                  h: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  ),
                  l: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  ),
                  n: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                  ),
                  o: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  ),
                  t: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                  ),
                  v: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  ),
                }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                prevDay: Schema.Struct({
                  c: Schema.Number.annotate({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                  h: Schema.Number.annotate({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                  l: Schema.Number.annotate({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                  o: Schema.Number.annotate({
                    description: 'The open price for the symbol in the given time period.',
                  }),
                  v: Schema.Number.annotate({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
                }).annotate({
                  description:
                    "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                }),
                ticker: Schema.String.annotate({
                  description: 'The exchange symbol that this item is traded under.',
                }),
                todaysChange: Schema.Number.annotate({
                  description: 'The value of the change from the previous day.',
                }),
                todaysChangePerc: Schema.Number.annotate({
                  description: 'The percentage change since the previous day.',
                }),
                updated: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The last updated timestamp.',
                }),
              }).annotate({
                description: 'Contains the requested snapshot data for the specified ticker.',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexDirection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ direction: Schema.Literals(['gainers', 'losers']) }),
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
            tickers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  day: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  }).annotate({
                    description:
                      'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
                  }),
                  fmv: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    }),
                  ),
                  lastQuote: Schema.Struct({
                    a: Schema.Number.annotate({ description: 'The ask price.' }),
                    b: Schema.Number.annotate({ description: 'The bid price.' }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The millisecond accuracy timestamp of the quote.',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The exchange ID on which this quote happened.',
                    }),
                  }).annotate({ description: 'The most recent quote for this ticker.' }),
                  min: Schema.Struct({
                    c: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                    ),
                    h: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                    ),
                    l: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                    ),
                    n: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                    ),
                    o: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                    ),
                    t: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                      }),
                    ),
                    v: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                    ),
                  }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                  prevDay: Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({
                    description:
                      "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
                  }),
                  ticker: Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                  todaysChange: Schema.Number.annotate({
                    description: 'The value of the change from the previous day.',
                  }),
                  todaysChangePerc: Schema.Number.annotate({
                    description: 'The percentage change since the previous day.',
                  }),
                  updated: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The last updated timestamp.',
                  }),
                }),
              ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksTickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tickers: Schema.optionalKey(Schema.Array(Schema.String)),
          include_otc: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of results for this request.',
              }),
            ),
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            tickers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  day: Schema.optionalKey(
                    Schema.Struct({
                      c: Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      dv: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The volume including fractional shares, respresented as a string.',
                        }),
                      ),
                      h: Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      o: Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      v: Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.annotate({
                        description: 'The volume weighted average price.',
                      }),
                    }).annotate({ description: 'The most recent daily bar for this ticker.' }),
                  ),
                  fmv: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    }),
                  ),
                  lastQuote: Schema.optionalKey(
                    Schema.Struct({
                      P: Schema.Number.annotate({ description: 'The ask price.' }),
                      S: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The ask size in lots.',
                      }),
                      p: Schema.Number.annotate({ description: 'The bid price.' }),
                      s: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The bid size in lots.',
                      }),
                      t: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                      }),
                    }).annotate({
                      description:
                        'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                    }),
                  ),
                  lastTrade: Schema.optionalKey(
                    Schema.Struct({
                      c: Schema.Array(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The condition code.',
                        }),
                      ).annotate({
                        description:
                          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                      }),
                      ds: Schema.String.annotate({
                        description:
                          'The size of the trade including fractional shares, respresented as a string.',
                      }),
                      i: Schema.String.annotate({
                        description:
                          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                      }),
                      p: Schema.Number.annotate({
                        description:
                          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                      }),
                      s: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The size (volume) of the trade.',
                      }),
                      t: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                      }),
                      x: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                      }),
                    }).annotate({
                      description:
                        'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                    }),
                  ),
                  min: Schema.optionalKey(
                    Schema.Struct({
                      av: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The accumulated volume.',
                      }),
                      c: Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      dav: Schema.String.annotate({
                        description:
                          'The accumulated volume including fractional shares, respresented as a string.',
                      }),
                      dv: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The volume including fractional shares, respresented as a string.',
                        }),
                      ),
                      h: Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.annotate({
                        description: 'The volume weighted average price.',
                      }),
                    }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                  ),
                  prevDay: Schema.optionalKey(
                    Schema.Struct({
                      c: Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      o: Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      v: Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.annotate({
                        description: 'The volume weighted average price.',
                      }),
                    }).annotate({ description: "The previous day's bar for this ticker." }),
                  ),
                  ticker: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                  ),
                  todaysChange: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The value of the change from the previous day.',
                    }),
                  ),
                  todaysChangePerc: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The percentage change since the previous day.',
                    }),
                  ),
                  updated: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The last updated timestamp.',
                    }),
                  ),
                }),
              ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksTickersStocksTicker: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stocksTicker: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            status: Schema.String.annotate({
              description: "The status of this request's response.",
            }),
          }).fields,
          ...Schema.Struct({
            request_id: Schema.String.annotate({
              description: 'A request id assigned by the server.',
            }),
          }).fields,
          ...Schema.Struct({
            ticker: Schema.optionalKey(
              Schema.Struct({
                day: Schema.optionalKey(
                  Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    dv: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The volume including fractional shares, respresented as a string.',
                      }),
                    ),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({ description: 'The most recent daily bar for this ticker.' }),
                ),
                fmv: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                  }),
                ),
                lastQuote: Schema.optionalKey(
                  Schema.Struct({
                    P: Schema.Number.annotate({ description: 'The ask price.' }),
                    S: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The ask size in lots.',
                    }),
                    p: Schema.Number.annotate({ description: 'The bid price.' }),
                    s: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The bid size in lots.',
                    }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                  }).annotate({
                    description:
                      'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                  }),
                ),
                lastTrade: Schema.optionalKey(
                  Schema.Struct({
                    c: Schema.Array(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The condition code.',
                      }),
                    ).annotate({
                      description:
                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                    }),
                    ds: Schema.String.annotate({
                      description:
                        'The size of the trade including fractional shares, respresented as a string.',
                    }),
                    i: Schema.String.annotate({
                      description:
                        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                    }),
                    p: Schema.Number.annotate({
                      description:
                        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                    }),
                    s: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The size (volume) of the trade.',
                    }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    }),
                  }).annotate({
                    description:
                      'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                  }),
                ),
                min: Schema.optionalKey(
                  Schema.Struct({
                    av: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The accumulated volume.',
                    }),
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    dav: Schema.String.annotate({
                      description:
                        'The accumulated volume including fractional shares, respresented as a string.',
                    }),
                    dv: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The volume including fractional shares, respresented as a string.',
                      }),
                    ),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The Unix millisecond timestamp for the start of the aggregate window.',
                    }),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                ),
                prevDay: Schema.optionalKey(
                  Schema.Struct({
                    c: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    o: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    v: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: Schema.Number.annotate({
                      description: 'The volume weighted average price.',
                    }),
                  }).annotate({ description: "The previous day's bar for this ticker." }),
                ),
                ticker: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The exchange symbol that this item is traded under.',
                  }),
                ),
                todaysChange: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The value of the change from the previous day.',
                  }),
                ),
                todaysChangePerc: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The percentage change since the previous day.',
                  }),
                ),
                updated: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The last updated timestamp.',
                  }),
                ),
              }).annotate({
                description: 'Contains the requested snapshot data for the specified ticker.',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksDirection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.Literals(['gainers', 'losers']),
          include_otc: Schema.optionalKey(Schema.Boolean),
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
            tickers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  day: Schema.optionalKey(
                    Schema.Struct({
                      c: Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      dv: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The volume including fractional shares, respresented as a string.',
                        }),
                      ),
                      h: Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      o: Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      v: Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.annotate({
                        description: 'The volume weighted average price.',
                      }),
                    }).annotate({ description: 'The most recent daily bar for this ticker.' }),
                  ),
                  fmv: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                    }),
                  ),
                  lastQuote: Schema.optionalKey(
                    Schema.Struct({
                      P: Schema.Number.annotate({ description: 'The ask price.' }),
                      S: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The ask size in lots.',
                      }),
                      p: Schema.Number.annotate({ description: 'The bid price.' }),
                      s: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The bid size in lots.',
                      }),
                      t: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                      }),
                    }).annotate({
                      description:
                        'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
                    }),
                  ),
                  lastTrade: Schema.optionalKey(
                    Schema.Struct({
                      c: Schema.Array(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The condition code.',
                        }),
                      ).annotate({
                        description:
                          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                      }),
                      ds: Schema.String.annotate({
                        description:
                          'The size of the trade including fractional shares, respresented as a string.',
                      }),
                      i: Schema.String.annotate({
                        description:
                          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                      }),
                      p: Schema.Number.annotate({
                        description:
                          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                      }),
                      s: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The size (volume) of the trade.',
                      }),
                      t: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                      }),
                      x: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                      }),
                    }).annotate({
                      description:
                        'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
                    }),
                  ),
                  min: Schema.optionalKey(
                    Schema.Struct({
                      av: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The accumulated volume.',
                      }),
                      c: Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      dav: Schema.String.annotate({
                        description:
                          'The accumulated volume including fractional shares, respresented as a string.',
                      }),
                      dv: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The volume including fractional shares, respresented as a string.',
                        }),
                      ),
                      h: Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      n: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of transactions in the aggregate window.',
                      }),
                      o: Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      t: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The Unix millisecond timestamp for the start of the aggregate window.',
                      }),
                      v: Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.annotate({
                        description: 'The volume weighted average price.',
                      }),
                    }).annotate({ description: 'The most recent minute bar for this ticker.' }),
                  ),
                  prevDay: Schema.optionalKey(
                    Schema.Struct({
                      c: Schema.Number.annotate({
                        description: 'The close price for the symbol in the given time period.',
                      }),
                      h: Schema.Number.annotate({
                        description: 'The highest price for the symbol in the given time period.',
                      }),
                      l: Schema.Number.annotate({
                        description: 'The lowest price for the symbol in the given time period.',
                      }),
                      o: Schema.Number.annotate({
                        description: 'The open price for the symbol in the given time period.',
                      }),
                      otc: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                        }),
                      ),
                      v: Schema.Number.annotate({
                        description: 'The trading volume of the symbol in the given time period.',
                      }),
                      vw: Schema.Number.annotate({
                        description: 'The volume weighted average price.',
                      }),
                    }).annotate({ description: "The previous day's bar for this ticker." }),
                  ),
                  ticker: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                  ),
                  todaysChange: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The value of the change from the previous day.',
                    }),
                  ),
                  todaysChangePerc: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The percentage change since the previous day.',
                    }),
                  ),
                  updated: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The last updated timestamp.',
                    }),
                  ),
                }),
              ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TicksStocksNbboTickerDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          timestampLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reverse: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            db_latency: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Latency in milliseconds for the query results from the database.',
              }),
            ),
            results_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of results for this request.',
              }),
            ),
            success: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this query was executed successfully.',
              }),
            ),
            ticker: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The exchange symbol that this item is traded under.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  ...Schema.Struct({
                    T: Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                    f: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                    }),
                    q: Schema.Union([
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
                          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                      }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                    y: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                    }),
                  }).fields,
                  ...Schema.Struct({
                    P: Schema.Number.annotate({ description: 'The ask price.' }),
                    S: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                    }),
                    X: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    }),
                    c: Schema.Array(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The condition code.',
                      }),
                    ).annotate({
                      description:
                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                    }),
                    i: Schema.Array(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The indicator code.\n',
                      }),
                    ).annotate({
                      description:
                        'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                    }),
                    p: Schema.Number.annotate({ description: 'The bid price.' }),
                    s: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    }),
                    z: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                    }),
                  }).fields,
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TicksStocksTradesTickerDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          timestampLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reverse: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            db_latency: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Latency in milliseconds for the query results from the database.',
              }),
            ),
            results_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of results for this request.',
              }),
            ),
            success: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this query was executed successfully.',
              }),
            ),
            ticker: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The exchange symbol that this item is traded under.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  ...Schema.Struct({
                    T: Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                    f: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                    }),
                    q: Schema.Union([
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
                          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                      }),
                    t: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                    }),
                    y: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                    }),
                  }).fields,
                  ...Schema.Struct({
                    c: Schema.Array(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The condition code.',
                      }),
                    ).annotate({
                      description:
                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                    }),
                    e: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The trade correction indicator.\n',
                    }),
                    i: Schema.String.annotate({
                      description:
                        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                    }),
                    p: Schema.Number.annotate({
                      description:
                        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                    }),
                    r: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The ID for the Trade Reporting Facility where the trade took place.\n',
                    }),
                    s: Schema.Number.annotate({
                      description: 'The size of a trade (also known as volume).\n',
                    }),
                    x: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                    }),
                    z: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                    }),
                  }).fields,
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
