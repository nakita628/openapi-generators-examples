import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountConfigurationsSchema,
  AccountSchema,
  ActivityTypeFilterSchema,
  AdvancedInstructionsSchema,
  AssetAttributeSchema,
  AssetsSchema,
  CanceledOrderResponseSchema,
  CorporateActionCaTypeSchema,
  CorporateAnnouncementSchema,
  CreateOrderRequestSchema,
  CreateWatchlistRequestSchema,
  CreateWhitelistedAddressRequestSchema,
  CryptoChainSchema,
  CryptoTransferSchema,
  CryptoWalletSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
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
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Account: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2AccountActivities: t.procedure
    .input(
      v.object({
        activity_types: v.optional(v.array(ActivityTypeFilterSchema)),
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
        direction: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountActivitiesActivityType: t.procedure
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
        direction: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountConfigurations: t.procedure.output(AccountConfigurationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2AccountConfigurations: t.procedure
    .input(AccountConfigurationsSchema)
    .output(AccountConfigurationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountPortfolioHistory: t.procedure
    .input(
      v.object({
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7D', '4W', '1M', '1A'] }))),
        timeframe: v.optional(PortfolioHistoryTimeframeSchema),
        intraday_reporting: v.optional(
          v.picklist(['market_hours', 'extended_hours', 'continuous']),
          'market_hours',
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
        ),
        pnl_reset: v.optional(v.picklist(['no_reset', 'per_day']), 'per_day'),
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
    .output(PortfolioHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Assets: t.procedure
    .input(
      v.object({
        status: v.optional(v.string()),
        asset_class: v.optional(v.string()),
        exchange: v.optional(v.string()),
        attributes: v.pipe(
          v.optional(v.array(AssetAttributeSchema), []),
          v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
        ),
      }),
    )
    .output(v.array(AssetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AssetsSymbolOrAssetId: t.procedure
    .input(v.object({ symbol_or_asset_id: v.string() }))
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendar: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_type: v.picklist(['TRADING', 'SETTLEMENT']),
        }),
      ),
    )
    .output(LegacyPublicCalendarRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clock: t.procedure.output(LegacyClockSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CorporateActionsAnnouncements: t.procedure
    .input(
      v.object({
        ca_types: v.array(CorporateActionCaTypeSchema),
        since: v.string(),
        until: v.string(),
        symbol: v.optional(v.string()),
        cusip: v.optional(v.string()),
        date_type: v.optional(
          v.picklist(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
          'payable_date',
        ),
      }),
    )
    .output(v.array(CorporateAnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CorporateActionsAnnouncementsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CorporateAnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContracts: t.procedure
    .input(
      v.partial(
        v.object({
          underlying_symbols: v.string(),
          show_deliverables: v.boolean(),
          status: v.picklist(['active', 'inactive']),
          expiration_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expiration_date_gte: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expiration_date_lte: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          root_symbol: v.string(),
          type: OptionContractTypeSchema,
          style: OptionContractStyleSchema,
          strike_price_gte: v.number(),
          strike_price_lte: v.number(),
          page_token: v.pipe(
            v.string(),
            v.metadata({
              examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
            }),
          ),
          limit: v.pipe(v.number(), v.integer()),
          ppind: v.boolean(),
        }),
      ),
    )
    .output(OptionContractsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContractsSymbolOrId: t.procedure
    .input(v.object({ symbol_or_id: v.string() }))
    .output(OptionContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Orders: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.pipe(v.picklist(['open', 'closed', 'all']), v.metadata({ examples: ['open'] })),
          limit: v.pipe(v.number(), v.integer()),
          after: v.string(),
          until: v.string(),
          direction: v.picklist(['asc', 'desc']),
          nested: v.boolean(),
          symbols: v.string(),
          side: v.string(),
          asset_class: v.array(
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
          before_order_id: v.string(),
          after_order_id: v.string(),
        }),
      ),
    )
    .output(v.array(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Orders: t.procedure
    .input(CreateOrderRequestSchema)
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Orders: t.procedure.output(v.array(CanceledOrderResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OrdersOrderId: t.procedure
    .input(
      v.object({
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        nested: v.optional(v.boolean()),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OrdersOrderId: t.procedure
    .input(
      v.object({
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OrdersOrderId: t.procedure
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
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersByClientOrderId: t.procedure
    .input(v.object({ client_order_id: v.string() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Positions: t.procedure.output(v.array(PositionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2Positions: t.procedure
    .input(v.partial(v.object({ cancel_orders: v.boolean() })))
    .output(v.array(PositionClosedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PositionsSymbolOrAssetId: t.procedure
    .input(v.object({ symbol_or_asset_id: v.string() }))
    .output(PositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PositionsSymbolOrAssetId: t.procedure
    .input(
      v.object({
        symbol_or_asset_id: v.string(),
        qty: v.optional(v.number()),
        percentage: v.optional(v.number()),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(
      v.object({
        symbol_or_contract_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdExercise: t.procedure
    .input(
      v.object({
        symbol_or_contract_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TokenizationMint: t.procedure
    .input(TokenizationMintRequestSchema)
    .output(TokenizationMintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequests: t.procedure
    .input(
      v.partial(
        v.object({
          type: TokenizationRequestTypeSchema,
          status: TokenizationRequestStatusSchema,
          underlying_symbol: v.string(),
          issuer: TokenizationIssuerSchema,
          network: TokenizationNetworkSchema,
          after: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
          before: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        }),
      ),
    )
    .output(v.array(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsTokenizationRequestId: t.procedure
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
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsByClientRequestId: t.procedure
    .input(
      v.object({
        client_request_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['ap-request-2025-11-04-001'] }),
        ),
      }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Wallets: t.procedure
    .input(
      v.partial(
        v.object({
          asset: v.string(),
          chain: CryptoChainSchema,
          network: v.picklist(['ethereum', 'solana']),
        }),
      ),
    )
    .output(CryptoWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsFeesEstimate: t.procedure
    .input(
      v.partial(
        v.object({
          asset: v.string(),
          from_address: v.string(),
          to_address: v.string(),
          amount: v.string(),
        }),
      ),
    )
    .output(WalletFeeEstimateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTransfers: t.procedure.output(CryptoTransferSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2WalletsTransfersTransferId: t.procedure
    .input(v.object({ transfer_id: v.string() }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTravelRuleVasps: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        emailDomain: v.optional(v.string()),
        chainalysisName: v.optional(v.string()),
        fields: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        order: v.pipe(
          v.optional(
            v.pipe(v.string(), v.regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)),
            'name:ASC',
          ),
          v.metadata({ examples: ['name:ASC'] }),
        ),
        includeSubsidiaryVASPs: v.optional(v.boolean(), false),
      }),
    )
    .output(SearchVASPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsWhitelists: t.procedure.output(WhitelistedAddressSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2WalletsWhitelists: t.procedure
    .input(CreateWhitelistedAddressRequestSchema)
    .output(WhitelistedAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(v.object({ whitelisted_address_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Watchlists: t.procedure.output(v.array(WatchlistWithoutAssetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Watchlists: t.procedure
    .input(CreateWatchlistRequestSchema)
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsWatchlistId: t.procedure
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
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsWatchlistId: t.procedure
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
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsWatchlistId: t.procedure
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
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistIdSymbol: t.procedure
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
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsByName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsByName: t.procedure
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
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsByName: t.procedure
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
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsByName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
