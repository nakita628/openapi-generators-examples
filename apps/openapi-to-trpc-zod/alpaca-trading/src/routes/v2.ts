import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        activity_types: z.array(ActivityTypeFilterSchema).exactOptional(),
        category: z.enum(['trade_activity', 'non_trade_activity']).exactOptional(),
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z.int().min(1).max(100).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .union([TradingActivitiesSchema, NonTradeActivitiesSchema])
          .meta({
            description:
              'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountActivitiesActivityType: t.procedure
    .input(
      z.object({
        activity_type: ActivityTypeFilterSchema,
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z.int().min(1).max(100).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .xor([TradingActivitiesSchema, NonTradeActivitiesSchema])
          .meta({
            description:
              'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
          }),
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
      z.object({
        period: z
          .string()
          .meta({ examples: ['7D', '4W', '1M', '1A'] })
          .exactOptional(),
        timeframe: PortfolioHistoryTimeframeSchema.exactOptional(),
        intraday_reporting: z
          .enum(['market_hours', 'extended_hours', 'continuous'])
          .default('market_hours')
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        pnl_reset: z.enum(['no_reset', 'per_day']).default('per_day').exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        extended_hours: z.string().exactOptional(),
        cashflow_types: z.string().exactOptional(),
      }),
    )
    .output(PortfolioHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Assets: t.procedure
    .input(
      z.object({
        status: z.string().exactOptional(),
        asset_class: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        attributes: z
          .array(AssetAttributeSchema)
          .default([])
          .meta({ examples: [['ptp_no_exception', 'ipo']] })
          .exactOptional(),
      }),
    )
    .output(z.array(AssetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AssetsSymbolOrAssetId: t.procedure
    .input(z.object({ symbol_or_asset_id: z.string() }))
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendar: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date_type: z.enum(['TRADING', 'SETTLEMENT']).exactOptional(),
      }),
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
      z.object({
        ca_types: z.array(CorporateActionCaTypeSchema),
        since: z.string(),
        until: z.string(),
        symbol: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        date_type: z
          .enum(['declaration_date', 'ex_date', 'record_date', 'payable_date'])
          .default('payable_date')
          .exactOptional(),
      }),
    )
    .output(z.array(CorporateAnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CorporateActionsAnnouncementsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CorporateAnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContracts: t.procedure
    .input(
      z.object({
        underlying_symbols: z.string().exactOptional(),
        show_deliverables: z.boolean().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        expiration_date: z.iso.date().exactOptional(),
        expiration_date_gte: z.iso.date().exactOptional(),
        expiration_date_lte: z.iso.date().exactOptional(),
        root_symbol: z.string().exactOptional(),
        type: OptionContractTypeSchema.exactOptional(),
        style: OptionContractStyleSchema.exactOptional(),
        strike_price_gte: z.number().exactOptional(),
        strike_price_lte: z.number().exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
          .exactOptional(),
        limit: z.int().exactOptional(),
        ppind: z.boolean().exactOptional(),
      }),
    )
    .output(OptionContractsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContractsSymbolOrId: t.procedure
    .input(z.object({ symbol_or_id: z.string() }))
    .output(OptionContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Orders: t.procedure
    .input(
      z.object({
        status: z
          .enum(['open', 'closed', 'all'])
          .meta({ examples: ['open'] })
          .exactOptional(),
        limit: z.int().exactOptional(),
        after: z.string().exactOptional(),
        until: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        nested: z.boolean().exactOptional(),
        symbols: z.string().exactOptional(),
        side: z.string().exactOptional(),
        asset_class: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        before_order_id: z.string().exactOptional(),
        after_order_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Orders: t.procedure
    .input(CreateOrderRequestSchema)
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Orders: t.procedure.output(z.array(CanceledOrderResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OrdersOrderId: t.procedure
    .input(z.object({ order_id: z.uuid(), nested: z.boolean().exactOptional() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OrdersOrderId: t.procedure.input(z.object({ order_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2OrdersOrderId: t.procedure
    .input(
      z.object({
        order_id: z.uuid(),
        advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
        client_order_id: z
          .string()
          .max(128)
          .meta({
            description:
              'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
          })
          .exactOptional(),
        limit_price: z
          .string()
          .meta({
            description:
              "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
            examples: ['3.14'],
          })
          .exactOptional(),
        notional: z
          .string()
          .meta({
            description:
              'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
            examples: ['750'],
          })
          .exactOptional(),
        qty: z
          .string()
          .meta({
            description:
              'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
            examples: ['4'],
          })
          .exactOptional(),
        stop_price: z
          .string()
          .meta({
            description: 'required if original order type is limit or stop_limit',
            examples: ['3.14'],
          })
          .exactOptional(),
        time_in_force: TimeInForceSchema.exactOptional(),
        trail: z
          .string()
          .meta({
            description:
              'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
            examples: ['3.14'],
          })
          .exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersByClientOrderId: t.procedure
    .input(z.object({ client_order_id: z.string() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Positions: t.procedure.output(z.array(PositionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2Positions: t.procedure
    .input(z.object({ cancel_orders: z.boolean().exactOptional() }))
    .output(z.array(PositionClosedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PositionsSymbolOrAssetId: t.procedure
    .input(z.object({ symbol_or_asset_id: z.string() }))
    .output(PositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PositionsSymbolOrAssetId: t.procedure
    .input(
      z.object({
        symbol_or_asset_id: z.string(),
        qty: z.number().exactOptional(),
        percentage: z.number().exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(z.object({ symbol_or_contract_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdExercise: t.procedure
    .input(z.object({ symbol_or_contract_id: z.uuid() }))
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
      z.object({
        type: TokenizationRequestTypeSchema.exactOptional(),
        status: TokenizationRequestStatusSchema.exactOptional(),
        underlying_symbol: z.string().exactOptional(),
        issuer: TokenizationIssuerSchema.exactOptional(),
        network: TokenizationNetworkSchema.exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
      }),
    )
    .output(z.array(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsTokenizationRequestId: t.procedure
    .input(z.object({ tokenization_request_id: z.uuid() }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsByClientRequestId: t.procedure
    .input(
      z.object({ client_request_id: z.string().meta({ examples: ['ap-request-2025-11-04-001'] }) }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Wallets: t.procedure
    .input(
      z.object({
        asset: z.string().exactOptional(),
        chain: CryptoChainSchema.exactOptional(),
        network: z.enum(['ethereum', 'solana']).exactOptional(),
      }),
    )
    .output(CryptoWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsFeesEstimate: t.procedure
    .input(
      z.object({
        asset: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        to_address: z.string().exactOptional(),
        amount: z.string().exactOptional(),
      }),
    )
    .output(WalletFeeEstimateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTransfers: t.procedure.output(CryptoTransferSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2WalletsTransfersTransferId: t.procedure
    .input(z.object({ transfer_id: z.string() }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTravelRuleVasps: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        emailDomain: z.string().exactOptional(),
        chainalysisName: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        per_page: z.int().min(1).max(100).default(10).exactOptional(),
        order: z
          .string()
          .regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)
          .default('name:ASC')
          .meta({ examples: ['name:ASC'] })
          .exactOptional(),
        includeSubsidiaryVASPs: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ whitelisted_address_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(z.object({ whitelisted_address_id: z.uuid(), travel_rule_info: TravelRuleInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Watchlists: t.procedure.output(z.array(WatchlistWithoutAssetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Watchlists: t.procedure
    .input(CreateWatchlistRequestSchema)
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsWatchlistId: t.procedure
    .input(z.object({ watchlist_id: z.uuid() }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsWatchlistId: t.procedure
    .input(
      z.object({
        watchlist_id: z.uuid(),
        name: z.string().meta({ description: 'The new watchlist name.' }).exactOptional(),
        symbols: z
          .array(z.string())
          .meta({
            description:
              'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          })
          .exactOptional(),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsWatchlistId: t.procedure
    .input(
      z.object({
        watchlist_id: z.uuid(),
        symbol: z
          .string()
          .meta({
            description:
              'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            examples: ['AAPL'],
          })
          .exactOptional(),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistId: t.procedure
    .input(z.object({ watchlist_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistIdSymbol: t.procedure
    .input(z.object({ watchlist_id: z.uuid(), symbol: z.string() }))
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsByName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsByName: t.procedure
    .input(
      z.object({
        name: z.string(),
        symbols: z
          .array(z.string())
          .meta({
            description:
              'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          })
          .exactOptional(),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsByName: t.procedure
    .input(
      z.object({
        name: z.string(),
        symbol: z
          .string()
          .meta({
            description:
              'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            examples: ['AAPL'],
          })
          .exactOptional(),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsByName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
