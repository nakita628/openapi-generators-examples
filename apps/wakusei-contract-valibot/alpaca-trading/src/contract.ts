import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountConfigurationsSchema,
  AccountSchema,
  ActivityTypeFilterSchema,
  AdvancedInstructionsSchema,
  AssetAttributeSchema,
  AssetsSchema,
  CanceledOrderResponseSchema,
  ClockRespSchema,
  CorporateActionCaTypeSchema,
  CorporateAnnouncementSchema,
  CreateLocateRequestSchema,
  CreateOrderRequestSchema,
  CreateWatchlistRequestSchema,
  CreateWhitelistedAddressRequestSchema,
  CryptoChainSchema,
  CryptoTransferSchema,
  CryptoWalletSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateStatusSchema,
  MarketSchema,
  NonTradeActivitiesSchema,
  OptionContractSchema,
  OptionContractStyleSchema,
  OptionContractTypeSchema,
  OptionContractsResponseSchema,
  OrderSchema,
  PortfolioHistorySchema,
  PortfolioHistoryTimeframeSchema,
  PositionClosedResponseSchema,
  PositionSchema,
  PublicCalendarRespSchema,
  SearchVASPsResponseSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintRequestSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRequestSchema,
  TokenizationRequestStatusSchema,
  TokenizationRequestTypeSchema,
  TradingActivitiesSchema,
  TravelRuleInfoSchema,
  WalletFeeEstimateResponseSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
} from './components'

export const contract = {
  getV1Locates: oc
    .route({
      method: 'GET',
      path: '/v1/locates',
      tags: ['Locates'],
      summary: 'List Locates',
      description:
        'Returns locates filtered by status, symbol, or date range. Results are sorted by `created_at` descending, with `id` descending as the tie-breaker. This endpoint is not available in paper trading.',
      successDescription:
        'Returns a list of locates for the account, or an empty list if no locates are found.',
    })
    .input(
      v.object({
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
            }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        status: v.optional(LocateStatusSchema),
        symbol: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(ListLocatesResponseSchema),
  postV1Locates: oc
    .route({
      method: 'POST',
      path: '/v1/locates',
      tags: ['Locates'],
      summary: 'Create Locate',
      description:
        'Creates a locate request for a short sale. This endpoint is not available in paper trading.\n\n**Idempotency**: Reusing the same key with the same request returns the original\nlocate response. Reusing the same key with a different request returns HTTP 422.\n',
      successStatus: 201,
    })
    .input(CreateLocateRequestSchema)
    .output(LocateSchema),
  getV1LocatesLocateId: oc
    .route({
      method: 'GET',
      path: '/v1/locates/{locate_id}',
      tags: ['Locates'],
      summary: 'Get Locate',
      description: 'Returns a locate by ID. This endpoint is not available in paper trading.',
      successDescription: 'Returns the requested locate.',
    })
    .input(
      v.object({
        locate_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LocateSchema),
  getV1LocatesQuotes: oc
    .route({
      method: 'GET',
      path: '/v1/locates/quotes',
      tags: ['Locates'],
      summary: 'Get Locate Quotes',
      description:
        'Returns locate availability and pricing for one or more symbols. This endpoint is not available in paper trading.',
      successDescription: 'Returns locate quotes for the requested symbols.',
    })
    .input(v.object({ symbols: v.string() }))
    .output(ListLocateQuotesResponseSchema),
  getV2beta1EventsActivities: oc
    .route({
      method: 'GET',
      path: '/v2beta1/events/activities',
      tags: ['Events'],
      summary: 'Subscribe to Activity Events (SSE)',
      description:
        'The Events API sends the real-time events and provides historical queries with SSE (Server Sent Events).\n\nThis endpoint streams events on account activities.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery parameter rules:\n- If `until` is specified, `since` is required.\n- If `until_id` is specified, `since_id` is required.\n- You cannot use `since` and `since_id` together.\nBehavior:\n- If `since` or `since_id` is not specified, this will not return any historic data.\n- If `until` or `until_id` is specified, stream will end at the specified point with status 200.\n\n---\n\nWarning: Currently, OAS-3 does not fully support responses from an SSE API.\n\nIn case the client code is generated from this OAS spec, please do not specify `since` and `until`, as the generated client may hang forever waiting for the response to end.\n\nIf you require the streaming capabilities, we recommend not using the generated clients for this specific endpoint until the OAS-3 standards define how to represent this behavior.\n\n---\n\n###  Comment messages\nAccording to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.\n\n#####  Slow client\n\nThe server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`\n\n##### Internal server error\n\nAn error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`\n\n---',
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.ulid())),
        until_id: v.optional(v.pipe(v.string(), v.ulid())),
      }),
    ),
  getV2Account: oc
    .route({
      method: 'GET',
      path: '/v2/account',
      tags: ['Accounts'],
      summary: 'Get Account',
      description: 'Returns your account details.',
    })
    .output(AccountSchema),
  getV2AccountActivities: oc
    .route({
      method: 'GET',
      path: '/v2/account/activities',
      tags: ['Account Activities'],
      summary: 'Retrieve Account Activities',
      description:
        'Returns a list of activities\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the last item on your current page of results.\n   For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.',
      successDescription: 'returns an array of Account activities',
    })
    .input(
      v.object({
        activity_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ActivityTypeFilterSchema),
          ),
        ),
        category: v.optional(v.picklist(['trade_activity', 'non_trade_activity'])),
        order_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'desc'),
            v.metadata({ examples: ['desc'] }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.union([TradingActivitiesSchema, NonTradeActivitiesSchema]),
          v.description(
            'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
          ),
        ),
      ),
    ),
  getV2AccountActivitiesActivityType: oc
    .route({
      method: 'GET',
      path: '/v2/account/activities/{activity_type}',
      tags: ['Account Activities'],
      summary: 'Retrieve Account Activities of Specific Type',
      description: 'Returns account activity entries for a specific type of activity.',
      successDescription: 'returns an array of Account activities',
    })
    .input(
      v.object({
        activity_type: ActivityTypeFilterSchema,
        order_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'desc'),
            v.metadata({ examples: ['desc'] }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.union([TradingActivitiesSchema, NonTradeActivitiesSchema]),
          v.description(
            'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
          ),
        ),
      ),
    ),
  getV2AccountConfigurations: oc
    .route({
      method: 'GET',
      path: '/v2/account/configurations',
      tags: ['Account Configurations'],
      summary: 'Get Account Configurations',
      description: 'gets the current account configuration values',
      successDescription: 'Successful response',
    })
    .output(AccountConfigurationsSchema),
  patchV2AccountConfigurations: oc
    .route({
      method: 'PATCH',
      path: '/v2/account/configurations',
      tags: ['Account Configurations'],
      summary: 'Account Configurations',
      description: 'Updates and returns the current account configuration values',
      successDescription: 'Successful response',
    })
    .input(AccountConfigurationsSchema)
    .output(AccountConfigurationsSchema),
  getV2AccountPortfolioHistory: oc
    .route({
      method: 'GET',
      path: '/v2/account/portfolio/history',
      tags: ['Portfolio History'],
      summary: 'Get Account Portfolio History',
      description:
        'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7D', '4W', '1M', '1A'] }))),
        timeframe: v.optional(PortfolioHistoryTimeframeSchema),
        intraday_reporting: v.optional(
          v.optional(v.picklist(['market_hours', 'extended_hours', 'continuous']), 'market_hours'),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
        ),
        pnl_reset: v.optional(v.optional(v.picklist(['no_reset', 'per_day']), 'per_day')),
        end: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
        ),
        extended_hours: v.optional(v.string()),
        cashflow_types: v.optional(v.string()),
      }),
    )
    .output(PortfolioHistorySchema),
  getV2Assets: oc
    .route({
      method: 'GET',
      path: '/v2/assets',
      tags: ['Assets'],
      summary: 'Get Assets',
      description:
        'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol.',
      successDescription: 'An array of asset objects',
    })
    .input(
      v.object({
        status: v.optional(v.string()),
        asset_class: v.optional(v.string()),
        exchange: v.optional(v.string()),
        attributes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AssetAttributeSchema),
              ),
              [],
            ),
            v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
          ),
        ),
      }),
    )
    .output(v.array(AssetsSchema)),
  getV2AssetsSymbolOrAssetId: oc
    .route({
      method: 'GET',
      path: '/v2/assets/{symbol_or_asset_id}',
      tags: ['Assets'],
      summary: 'Get an Asset by ID or Symbol',
      description:
        'Get the asset model for a given symbol or asset_id. The symbol or asset_id should be passed in as a path parameter.\n\n**Note**: For crypto, the symbol has to follow old symbology, e.g. BTCUSD.\n\n**Note**: For coin pairs, the symbol should be separated by a slash (/), e.g. BTC/USDT. Since the slash is a special character in HTTP, use the URL encoded version instead, e.g. /v2/assets/BTC%2FUSDT',
      successDescription: 'An Asset object',
    })
    .input(v.object({ symbol_or_asset_id: v.string() }))
    .output(AssetsSchema),
  getV2Calendar: oc
    .route({
      method: 'GET',
      path: '/v2/calendar',
      tags: ['Calendar'],
      summary: 'Get US Market Calendar',
      description:
        'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.\n',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        date_type: v.optional(v.picklist(['TRADING', 'SETTLEMENT'])),
      }),
    )
    .output(LegacyPublicCalendarRespSchema),
  getV2Clock: oc
    .route({
      method: 'GET',
      path: '/v2/clock',
      tags: ['Calendar'],
      summary: 'Get US Market Clock',
      description:
        'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.\n',
    })
    .output(LegacyClockSchema),
  getV2CorporateActionsAnnouncements: oc
    .route({
      method: 'GET',
      path: '/v2/corporate_actions/announcements',
      tags: ['Corporate Actions'],
      summary: 'Retrieve Announcements',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      deprecated: true,
    })
    .input(
      v.object({
        ca_types: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CorporateActionCaTypeSchema),
        ),
        since: v.string(),
        until: v.string(),
        symbol: v.optional(v.string()),
        cusip: v.optional(v.string()),
        date_type: v.optional(
          v.optional(
            v.picklist(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
            'payable_date',
          ),
        ),
      }),
    )
    .output(v.array(CorporateAnnouncementSchema)),
  getV2CorporateActionsAnnouncementsId: oc
    .route({
      method: 'GET',
      path: '/v2/corporate_actions/announcements/{id}',
      tags: ['Corporate Actions'],
      summary: 'Retrieve a Specific Announcement',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      deprecated: true,
    })
    .input(v.object({ id: v.string() }))
    .output(CorporateAnnouncementSchema),
  getV2OptionsContracts: oc
    .route({
      method: 'GET',
      path: '/v2/options/contracts',
      tags: ['Assets'],
      summary: 'Get Option Contracts',
      description:
        'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria.\nBy default only active contracts that expire before the upcoming weekend are returned.\n',
      successDescription: 'Successful Response.',
    })
    .input(
      v.object({
        underlying_symbols: v.optional(v.string()),
        show_deliverables: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['active', 'inactive'])),
        expiration_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expiration_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expiration_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        root_symbol: v.optional(v.string()),
        type: v.optional(OptionContractTypeSchema),
        style: v.optional(OptionContractStyleSchema),
        strike_price_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        strike_price_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
            }),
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
        ppind: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OptionContractsResponseSchema),
  getV2OptionsContractsSymbolOrId: oc
    .route({
      method: 'GET',
      path: '/v2/options/contracts/{symbol_or_id}',
      tags: ['Assets'],
      summary: 'Get an option contract by ID or Symbol',
      description:
        'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
      successDescription: 'An option contract',
    })
    .input(v.object({ symbol_or_id: v.string() }))
    .output(OptionContractSchema),
  getV2Orders: oc
    .route({
      method: 'GET',
      path: '/v2/orders',
      tags: ['Orders'],
      summary: 'Get All Orders',
      description:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.',
      successDescription: 'Successful response\n\nAn array of Order objects',
    })
    .input(
      v.object({
        status: v.optional(
          v.pipe(v.picklist(['open', 'closed', 'all']), v.metadata({ examples: ['open'] })),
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
        after: v.optional(v.string()),
        until: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        nested: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        symbols: v.optional(v.string()),
        side: v.optional(v.string()),
        asset_class: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'us_equity',
                'us_option',
                'crypto',
                'crypto_perp',
                'treasury',
                'corporate',
                'global_equity',
                'us_index',
                'us_equity_chain',
                'ipo',
                'all',
              ]),
            ),
          ),
        ),
        before_order_id: v.optional(v.string()),
        after_order_id: v.optional(v.string()),
      }),
    )
    .output(v.array(OrderSchema)),
  postV2Orders: oc
    .route({
      method: 'POST',
      path: '/v2/orders',
      tags: ['Orders'],
      summary: 'Create an Order',
      description:
        'Places a new order for the given account. An order request may be rejected if the account is not authorized for trading, or if the tradable balance is insufficient to fill the order.',
      successDescription: 'Successful response',
    })
    .input(CreateOrderRequestSchema)
    .output(OrderSchema),
  deleteV2Orders: oc
    .route({
      method: 'DELETE',
      path: '/v2/orders',
      tags: ['Orders'],
      summary: 'Delete All Orders',
      description:
        'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled. If an order is no longer cancelable, the server will respond with status 500 and reject the request.',
      successStatus: 207,
      successDescription:
        'Multi-Status with body.\n\nan array of objects that include the order id and http status code for each status request.',
    })
    .output(v.array(CanceledOrderResponseSchema)),
  getV2OrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v2/orders/{order_id}',
      tags: ['Orders'],
      summary: 'Get Order by ID',
      description: 'Retrieves a single order for the given order_id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        nested: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OrderSchema),
  deleteV2OrdersOrderId: oc
    .route({
      method: 'DELETE',
      path: '/v2/orders/{order_id}',
      tags: ['Orders'],
      summary: 'Delete Order by ID',
      description:
        'Attempts to cancel an Open Order. If the order is no longer cancelable, the request will be rejected with status 422; otherwise accepted with return status 204.',
      successStatus: 204,
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV2OrdersOrderId: oc
    .route({
      method: 'PATCH',
      path: '/v2/orders/{order_id}',
      tags: ['Orders'],
      summary: 'Replace Order by ID',
      description:
        'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.\n\nA success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel.\n\nWhile an order is being replaced, buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.\n\nNote: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.\n\nNote: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.\n\nNote: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request.\n',
      successDescription: 'Successful response\n\nThe new Order object with the new order ID.',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        advanced_instructions: v.optional(AdvancedInstructionsSchema),
        client_order_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
            ),
          ),
        ),
        limit_price: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
            ),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        notional: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
            ),
            v.metadata({ examples: ['750'] }),
          ),
        ),
        qty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
            ),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        stop_price: v.optional(
          v.pipe(
            v.string(),
            v.description('required if original order type is limit or stop_limit'),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        time_in_force: v.optional(TimeInForceSchema),
        trail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
            ),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
      }),
    )
    .output(OrderSchema),
  getV2OrdersByClientOrderId: oc
    .route({
      method: 'GET',
      path: '/v2/orders:by_client_order_id',
      tags: ['Orders'],
      summary: 'Get Order by Client Order ID',
      description: 'Retrieves a single order specified by the client order ID.',
      successDescription: 'Successfully retrieved the order matching the client_order_id.',
    })
    .input(v.object({ client_order_id: v.string() }))
    .output(OrderSchema),
  getV2Positions: oc
    .route({
      method: 'GET',
      path: '/v2/positions',
      tags: ['Positions'],
      summary: 'All Open Positions',
      description:
        "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API\n\nRetrieves a list of the account's open positions",
      successDescription: 'Successful response',
    })
    .output(v.array(PositionSchema)),
  deleteV2Positions: oc
    .route({
      method: 'DELETE',
      path: '/v2/positions',
      tags: ['Positions'],
      summary: 'Close All Positions',
      description:
        "Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.",
      successStatus: 207,
      successDescription: 'Multi-Status with body.\n\nan array of PositionClosed responses',
    })
    .input(
      v.object({
        cancel_orders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PositionClosedResponseSchema)),
  getV2PositionsSymbolOrAssetId: oc
    .route({
      method: 'GET',
      path: '/v2/positions/{symbol_or_asset_id}',
      tags: ['Positions'],
      summary: 'Get an Open Position',
      description: "Retrieves the account's open position for the given symbol or assetId.",
      successDescription: 'Successful response',
    })
    .input(v.object({ symbol_or_asset_id: v.string() }))
    .output(PositionSchema),
  deleteV2PositionsSymbolOrAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v2/positions/{symbol_or_asset_id}',
      tags: ['Positions'],
      summary: 'Close a Position',
      description:
        "Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.",
      successDescription:
        'Successful response\n\nReturns the order created to close out this position',
    })
    .input(
      v.object({
        symbol_or_asset_id: v.string(),
        qty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        percentage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(OrderSchema),
  postV2PositionsSymbolOrContractIdDoNotExercise: oc
    .route({
      method: 'POST',
      path: '/v2/positions/{symbol_or_contract_id}/do-not-exercise',
      tags: ['Positions'],
      summary: 'Do Not Exercise an Options Position',
      description:
        'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior.\nTo override this behavior and submit an exercise instruction, please contact our support team.',
      successDescription:
        'Successful Response\n\nDo-not-exercise instruction successfully submitted.',
    })
    .input(
      v.object({
        symbol_or_contract_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV2PositionsSymbolOrContractIdExercise: oc
    .route({
      method: 'POST',
      path: '/v2/positions/{symbol_or_contract_id}/exercise',
      tags: ['Positions'],
      summary: 'Exercise an Options Position',
      description:
        'This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms.\nAll available held shares of this option contract will be exercised.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry.\nExercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle.\nTo cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.',
      successDescription: 'Successful Response\n\nExercise instruction successfully submitted.',
    })
    .input(
      v.object({
        symbol_or_contract_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV2TokenizationMint: oc
    .route({
      method: 'POST',
      path: '/v2/tokenization/mint',
      tags: ['Tokenization'],
      summary: 'Mint a Tokenized Asset',
      description:
        'This endpoint is used by an Authorized Participant to request the minting of a tokenized asset.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one mint request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nmint. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).',
      successDescription: 'Successfully requested minting of a tokenized asset.',
    })
    .input(TokenizationMintRequestSchema)
    .output(TokenizationMintResponseSchema),
  getV2TokenizationRequests: oc
    .route({
      method: 'GET',
      path: '/v2/tokenization/requests',
      tags: ['Tokenization'],
      summary: 'List Tokenization Requests',
      description:
        'An Authorized Participant can use this endpoint to list the tokenization requests performed on the Instant Tokenization Network (ITN).',
      successDescription: 'Successful response\n\nA list of tokenization requests',
    })
    .input(
      v.object({
        type: v.optional(TokenizationRequestTypeSchema),
        status: v.optional(TokenizationRequestStatusSchema),
        underlying_symbol: v.optional(v.string()),
        issuer: v.optional(TokenizationIssuerSchema),
        network: v.optional(TokenizationNetworkSchema),
        after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        ),
      }),
    )
    .output(v.array(TokenizationRequestSchema)),
  getV2TokenizationRequestsTokenizationRequestId: oc
    .route({
      method: 'GET',
      path: '/v2/tokenization/requests/{tokenization_request_id}',
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by ID',
      description:
        'An Authorized Participant can use this endpoint to retrieve a single tokenization request, mint or redeem, by its `tokenization_request_id`.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        tokenization_request_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TokenizationRequestSchema),
  getV2TokenizationRequestsByClientRequestId: oc
    .route({
      method: 'GET',
      path: '/v2/tokenization/requests:by_client_request_id',
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by `client_request_id`',
      description:
        'An Authorized Participant can use this endpoint to retrieve a single mint tokenization request by their own `client_request_id` -- the AP-supplied label originally passed on the mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        client_request_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['ap-request-2025-11-04-001'] }),
        ),
      }),
    )
    .output(TokenizationRequestSchema),
  getV2Wallets: oc
    .route({
      method: 'GET',
      path: '/v2/wallets',
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Wallets',
      description:
        'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
      successDescription:
        'A single wallet object if an asset is specified or an array of wallet objects if no asset is specified',
    })
    .input(
      v.object({
        asset: v.optional(v.string()),
        chain: v.optional(CryptoChainSchema),
        network: v.optional(v.picklist(['ethereum', 'solana'])),
      }),
    )
    .output(CryptoWalletSchema),
  getV2WalletsFeesEstimate: oc
    .route({
      method: 'GET',
      path: '/v2/wallets/fees/estimate',
      tags: ['Crypto Funding'],
      summary: 'Returns the estimated gas fee for a proposed transaction.',
      description:
        'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
    })
    .input(
      v.object({
        asset: v.optional(v.string()),
        from_address: v.optional(v.string()),
        to_address: v.optional(v.string()),
        amount: v.optional(v.string()),
      }),
    )
    .output(WalletFeeEstimateResponseSchema),
  getV2WalletsTransfers: oc
    .route({
      method: 'GET',
      path: '/v2/wallets/transfers',
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Transfers',
      description:
        'Returns an array of all transfers associated with the given account across all wallets.',
      successDescription: 'An array of transfer objects',
    })
    .output(CryptoTransferSchema),
  getV2WalletsTransfersTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/wallets/transfers/{transfer_id}',
      tags: ['Crypto Funding'],
      summary: 'Retrieve a Crypto Funding Transfer',
      description: 'Returns a specific wallet transfer by passing into the query the transfer_id.',
      successDescription: 'A single crypto transfer object',
    })
    .input(v.object({ transfer_id: v.string() }))
    .output(CryptoTransferSchema),
  getV2WalletsTravelRuleVasps: oc
    .route({
      method: 'GET',
      path: '/v2/wallets/travel-rule/vasps',
      tags: ['Crypto Funding'],
      summary: 'Search for VASPs',
      description:
        "Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network.\nThis endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting\ntravel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
      successDescription:
        'Successful request. `vasps` lists each match and is an empty array when nothing matches.',
    })
    .input(
      v.object({
        q: v.optional(v.string()),
        emailDomain: v.optional(v.string()),
        chainalysisName: v.optional(v.string()),
        fields: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
              ),
              'name:ASC',
            ),
            v.metadata({ examples: ['name:ASC'] }),
          ),
        ),
        includeSubsidiaryVASPs: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(SearchVASPsResponseSchema),
  getV2WalletsWhitelists: oc
    .route({
      method: 'GET',
      path: '/v2/wallets/whitelists',
      tags: ['Crypto Funding'],
      summary: 'An array of whitelisted addresses',
      description: 'Returns the list of whitelisted withdrawal addresses for your account.',
      successDescription: 'An array of whitelisted objects',
    })
    .output(WhitelistedAddressSchema),
  postV2WalletsWhitelists: oc
    .route({
      method: 'POST',
      path: '/v2/wallets/whitelists',
      tags: ['Crypto Funding'],
      summary: 'Request a new whitelisted address',
      description:
        'Submits a new whitelisted withdrawal address for your account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.\n\nWhere travel rule reporting applies to your account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.\n\nNote that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.',
      successDescription: 'Successfully requested a whitelisted address',
    })
    .input(CreateWhitelistedAddressRequestSchema)
    .output(WhitelistedAddressSchema),
  deleteV2WalletsWhitelistsWhitelistedAddressId: oc
    .route({
      method: 'DELETE',
      path: '/v2/wallets/whitelists/{whitelisted_address_id}',
      tags: ['Crypto Funding'],
      summary: 'Delete a whitelisted address',
      description:
        'Deletes a whitelisted withdrawal address by ID. Subsequent withdrawals targeting the deleted address will be rejected.',
      successDescription: 'Successfully deleted a whitelisted address',
    })
    .input(v.object({ whitelisted_address_id: v.string() })),
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: oc
    .route({
      method: 'PATCH',
      path: '/v2/wallets/whitelists/{whitelisted_address_id}/travel-rule-info',
      tags: ['Crypto Funding'],
      summary: 'Update travel rule information for a whitelisted wallet',
      description:
        "You are required to supply travel rule information for the crypto wallets you're withdrawing to.\n\nIt is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to,\notherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.\n\nIf the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.",
      successDescription: 'Successfully updated travel rule information',
    })
    .input(
      v.object({
        whitelisted_address_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        travel_rule_info: TravelRuleInfoSchema,
      }),
    ),
  getV2Watchlists: oc
    .route({
      method: 'GET',
      path: '/v2/watchlists',
      tags: ['Watchlists'],
      summary: 'Get All Watchlists',
      description: 'Returns the list of watchlists registered under the account.',
      successDescription: 'Successful response',
    })
    .output(v.array(WatchlistWithoutAssetSchema)),
  postV2Watchlists: oc
    .route({
      method: 'POST',
      path: '/v2/watchlists',
      tags: ['Watchlists'],
      summary: 'Create Watchlist',
      description: 'Create a new watchlist with initial set of assets.',
      successDescription: 'Successful response',
    })
    .input(CreateWatchlistRequestSchema)
    .output(WatchlistSchema),
  getV2WatchlistsWatchlistId: oc
    .route({
      method: 'GET',
      path: '/v2/watchlists/{watchlist_id}',
      tags: ['Watchlists'],
      summary: 'Get Watchlist by ID',
      description: 'Returns a watchlist identified by the ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WatchlistSchema),
  postV2WatchlistsWatchlistId: oc
    .route({
      method: 'POST',
      path: '/v2/watchlists/{watchlist_id}',
      tags: ['Watchlists'],
      summary: 'Add Asset to Watchlist',
      description: 'Append an asset for the symbol to the end of watchlist asset list',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            ),
            v.metadata({ examples: ['AAPL'] }),
          ),
        ),
      }),
    )
    .output(WatchlistSchema),
  putV2WatchlistsWatchlistId: oc
    .route({
      method: 'PUT',
      path: '/v2/watchlists/{watchlist_id}',
      tags: ['Watchlists'],
      summary: 'Update Watchlist By Id',
      description: 'Update the name and/or content of watchlist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The new watchlist name.'))),
        symbols: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            ),
          ),
        ),
      }),
    )
    .output(WatchlistSchema),
  deleteV2WatchlistsWatchlistId: oc
    .route({
      method: 'DELETE',
      path: '/v2/watchlists/{watchlist_id}',
      tags: ['Watchlists'],
      summary: 'Delete Watchlist By Id',
      description: 'Delete a watchlist. This is a permanent deletion.',
      successStatus: 204,
    })
    .input(
      v.object({
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteV2WatchlistsWatchlistIdSymbol: oc
    .route({
      method: 'DELETE',
      path: '/v2/watchlists/{watchlist_id}/{symbol}',
      tags: ['Watchlists'],
      summary: 'Delete Symbol from Watchlist',
      description: 'Delete one entry for an asset by symbol name',
      successDescription: 'Returns the updated watchlist',
    })
    .input(
      v.object({
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol: v.string(),
      }),
    )
    .output(WatchlistSchema),
  getV2WatchlistsByName: oc
    .route({
      method: 'GET',
      path: '/v2/watchlists:by_name',
      tags: ['Watchlists'],
      summary: 'Get Watchlist by Name',
      description:
        'You can also call GET, PUT, POST and DELETE with watchlist name with another endpoint /v2/watchlists:by_name and query parameter name=<watchlist_name>, instead of /v2/watchlists/{watchlist_id} endpoints\n\nReturns a watchlist by name',
      successDescription: 'Successful response',
    })
    .input(v.object({ name: v.string() }))
    .output(WatchlistSchema),
  postV2WatchlistsByName: oc
    .route({
      method: 'POST',
      path: '/v2/watchlists:by_name',
      tags: ['Watchlists'],
      summary: 'Add Asset to Watchlist By Name',
      description: 'Append an asset for the symbol to the end of watchlist asset list',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            ),
            v.metadata({ examples: ['AAPL'] }),
          ),
        ),
      }),
    )
    .output(WatchlistSchema),
  putV2WatchlistsByName: oc
    .route({
      method: 'PUT',
      path: '/v2/watchlists:by_name',
      tags: ['Watchlists'],
      summary: 'Update Watchlist By Name',
      description: 'Update the name and/or content of watchlist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        symbols: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            ),
          ),
        ),
      }),
    )
    .output(WatchlistSchema),
  deleteV2WatchlistsByName: oc
    .route({
      method: 'DELETE',
      path: '/v2/watchlists:by_name',
      tags: ['Watchlists'],
      summary: 'Delete Watchlist By Name',
      description: 'Delete a watchlist. This is a permanent deletion.',
      successStatus: 204,
    })
    .input(v.object({ name: v.string() })),
  getV3CalendarMarket: oc
    .route({
      method: 'GET',
      path: '/v3/calendar/{market}',
      tags: ['Calendar'],
      summary: 'Get Market Calendar',
      description: 'This endpoint returns the market calendar.',
    })
    .input(
      v.object({
        market: MarketSchema,
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        timezone: v.optional(v.literal('UTC')),
      }),
    )
    .output(PublicCalendarRespSchema),
  getV3Clock: oc
    .route({
      method: 'GET',
      path: '/v3/clock',
      tags: ['Calendar'],
      summary: 'Get Market Clock',
      description:
        "This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.\n",
    })
    .input(
      v.object({
        markets: v.optional(v.string()),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ClockRespSchema),
}
