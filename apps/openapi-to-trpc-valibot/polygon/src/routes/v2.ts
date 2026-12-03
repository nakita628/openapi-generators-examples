import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AggsGroupedLocaleGlobalMarketCryptoDate: t.procedure
    .input(v.object({ date: v.string(), adjusted: v.optional(v.boolean()) }))
    .output(
      v.intersect([
        v.object({
          adjusted: v.pipe(
            v.boolean(),
            v.description('Whether or not this response was adjusted for splits.'),
          ),
          queryCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsGroupedLocaleGlobalMarketFxDate: t.procedure
    .input(v.object({ date: v.string(), adjusted: v.optional(v.boolean()) }))
    .output(
      v.intersect([
        v.object({
          adjusted: v.pipe(
            v.boolean(),
            v.description('Whether or not this response was adjusted for splits.'),
          ),
          queryCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsGroupedLocaleUsMarketStocksDate: t.procedure
    .input(
      v.object({
        date: v.string(),
        adjusted: v.optional(v.boolean()),
        include_otc: v.optional(v.boolean()),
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerCryptoTickerPrev: t.procedure
    .input(v.object({ cryptoTicker: v.string(), adjusted: v.optional(v.boolean()) }))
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      v.object({
        cryptoTicker: v.string(),
        multiplier: v.pipe(v.number(), v.integer()),
        timespan: v.picklist([
          'second',
          'minute',
          'hour',
          'day',
          'week',
          'month',
          'quarter',
          'year',
        ]),
        from: v.string(),
        to: v.string(),
        adjusted: v.optional(v.boolean()),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerForexTickerPrev: t.procedure
    .input(v.object({ forexTicker: v.string(), adjusted: v.optional(v.boolean()) }))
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerForexTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      v.object({
        forexTicker: v.string(),
        multiplier: v.pipe(v.number(), v.integer()),
        timespan: v.picklist([
          'second',
          'minute',
          'hour',
          'day',
          'week',
          'month',
          'quarter',
          'year',
        ]),
        from: v.string(),
        to: v.string(),
        adjusted: v.optional(v.boolean()),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerIndicesTickerPrev: t.procedure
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      v.object({
        indicesTicker: v.string(),
        multiplier: v.pipe(v.number(), v.integer()),
        timespan: v.picklist([
          'second',
          'minute',
          'hour',
          'day',
          'week',
          'month',
          'quarter',
          'year',
        ]),
        from: v.string(),
        to: v.string(),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerOptionsTickerPrev: t.procedure
    .input(v.object({ optionsTicker: v.string(), adjusted: v.optional(v.boolean()) }))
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      v.object({
        optionsTicker: v.string(),
        multiplier: v.pipe(v.number(), v.integer()),
        timespan: v.picklist([
          'second',
          'minute',
          'hour',
          'day',
          'week',
          'month',
          'quarter',
          'year',
        ]),
        from: v.string(),
        to: v.string(),
        adjusted: v.optional(v.boolean()),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerStocksTickerPrev: t.procedure
    .input(v.object({ stocksTicker: v.string(), adjusted: v.optional(v.boolean()) }))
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      v.object({
        stocksTicker: v.string(),
        multiplier: v.pipe(v.number(), v.integer()),
        timespan: v.picklist([
          'second',
          'minute',
          'hour',
          'day',
          'week',
          'month',
          'quarter',
          'year',
        ]),
        from: v.string(),
        to: v.string(),
        adjusted: v.optional(v.boolean()),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
            v.description(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastNbboStocksTicker: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastTradeOptionsTicker: t.procedure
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
                v.description(
                  'The ID for the Trade Reporting Facility where the trade took place.',
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastTradeStocksTicker: t.procedure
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
                v.description(
                  'The ID for the Trade Reporting Facility where the trade took place.',
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReferenceNews: t.procedure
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
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 10),
          v.metadata({ examples: [10] }),
        ),
        sort: v.pipe(
          v.optional(v.literal('published_utc'), 'published_utc'),
          v.metadata({ examples: ['published_utc'] }),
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
                image_url: v.optional(
                  v.pipe(v.string(), v.description("The article's image URL.")),
                ),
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
                    homepage_url: v.pipe(
                      v.string(),
                      v.description("The publisher's homepage URL."),
                    ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickers: t.procedure
    .input(v.partial(v.object({ tickers: v.array(v.string()) })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTicker: t.procedure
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
              v.description('Contains the requested snapshot data for the specified ticker.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoDirection: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexTickers: t.procedure
    .input(v.partial(v.object({ tickers: v.array(v.string()) })))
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexTickersTicker: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexDirection: t.procedure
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksTickers: t.procedure
    .input(v.partial(v.object({ tickers: v.array(v.string()), include_otc: v.boolean() })))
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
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
                        v: v.pipe(
                          v.number(),
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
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
                        v: v.pipe(
                          v.number(),
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksTickersStocksTicker: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksDirection: t.procedure
    .input(
      v.object({
        direction: v.picklist(['gainers', 'losers']),
        include_otc: v.optional(v.boolean()),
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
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
                        v: v.pipe(
                          v.number(),
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
                          v.description(
                            'The highest price for the symbol in the given time period.',
                          ),
                        ),
                        l: v.pipe(
                          v.number(),
                          v.description(
                            'The lowest price for the symbol in the given time period.',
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
                        v: v.pipe(
                          v.number(),
                          v.description(
                            'The trading volume of the symbol in the given time period.',
                          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TicksStocksNbboTickerDate: t.procedure
    .input(
      v.object({
        ticker: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        timestamp: v.optional(v.pipe(v.number(), v.integer())),
        timestampLimit: v.optional(v.pipe(v.number(), v.integer())),
        reverse: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The indicator code.\n'),
                      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TicksStocksTradesTickerDate: t.procedure
    .input(
      v.object({
        ticker: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        timestamp: v.optional(v.pipe(v.number(), v.integer())),
        timestampLimit: v.optional(v.pipe(v.number(), v.integer())),
        reverse: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
