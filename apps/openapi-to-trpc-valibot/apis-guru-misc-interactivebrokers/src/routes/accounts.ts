import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(v.object({ account: v.string() }))
    .output(
      v.partial(
        v.object({ accounts: v.pipe(v.array(v.string()), v.description('Unique account id')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountOrderImpact: t.procedure
    .input(
      v.object({
        account: v.string(),
        'Aux Price': v.optional(
          v.pipe(v.number(), v.description('Required price to support Stop and Stop Limit orders')),
        ),
        ContractId: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            ),
          ),
        ),
        Currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            ),
          ),
        ),
        CustomerOrderId: v.optional(
          v.pipe(v.string(), v.description('The order ID assigned by the customer.')),
        ),
        InstrumentType: v.optional(
          v.pipe(v.string(), v.description('The instrument type of the contract')),
        ),
        ListingExchange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            ),
          ),
        ),
        'Order Type': v.optional(OrderTypeSchema),
        Price: v.optional(v.pipe(v.number(), v.description('The order price'))),
        Quantity: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
        ),
        Side: v.optional(
          v.pipe(v.union([v.literal(1), v.literal(2)]), v.description("Buy = '1', Sell = '2'")),
        ),
        Ticker: v.optional(
          v.pipe(v.string(), v.description('The symbol that identifies the trading product')),
        ),
        'Time in Force': v.optional(TimeInForceSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          Commission: v.number(),
          CommissionsCurrency: v.string(),
          EquityWithLoan: v.number(),
          InitMargin: v.number(),
          InitMarginBefore: v.number(),
          MaintMargin: v.number(),
          MaintMarginBefore: v.number(),
          MarginCurrency: v.string(),
          MaxCommissions: v.number(),
          MinCommissions: v.number(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountOrders: t.procedure
    .input(v.object({ account: v.string() }))
    .output(v.array(OrderStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountOrders: t.procedure
    .input(
      v.object({
        account: v.string(),
        'Aux Price': v.optional(
          v.pipe(v.number(), v.description('Required Price to support Stop and Stop Limit orders')),
        ),
        ContractId: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            ),
          ),
        ),
        Currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            ),
          ),
        ),
        CustomerOrderId: v.optional(
          v.pipe(v.string(), v.description('The order ID assigned by the customer.')),
        ),
        GermanHftAlgo: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            ),
          ),
        ),
        InstrumentType: v.optional(
          v.pipe(v.string(), v.description('The instrument type of the contract')),
        ),
        ListingExchange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            ),
          ),
        ),
        Mifid2Algo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            ),
          ),
        ),
        Mifid2DecisionMaker: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            ),
          ),
        ),
        Mifid2ExecutionAlgo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            ),
          ),
        ),
        Mifid2ExecutionTrader: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            ),
          ),
        ),
        'Order Type': v.optional(OrderTypeSchema),
        OrderRestrictions: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
            ),
          ),
        ),
        'Outside RTH': v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            ),
          ),
        ),
        Price: v.optional(v.pipe(v.number(), v.description('The order price'))),
        Quantity: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
        ),
        Side: v.optional(
          v.pipe(v.union([v.literal(1), v.literal(2)]), v.description("Buy = '1', Sell = '2'")),
        ),
        Ticker: v.optional(
          v.pipe(v.string(), v.description('The symbol that identifies the trading product')),
        ),
        'Time in Force': v.optional(TimeInForceSchema),
      }),
    )
    .output(v.array(OrderStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(v.object({ account: v.string(), CustomerOrderId: v.string() }))
    .output(v.array(OrderStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(
      v.object({
        account: v.string(),
        CustomerOrderId: v.string(),
        'Aux Price': v.optional(
          v.pipe(v.number(), v.description('Required Price to support Stop and Stop Limit orders')),
        ),
        GermanHftAlgo: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            ),
          ),
        ),
        Mifid2Algo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            ),
          ),
        ),
        Mifid2DecisionMaker: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            ),
          ),
        ),
        Mifid2ExecutionAlgo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            ),
          ),
        ),
        Mifid2ExecutionTrader: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            ),
          ),
        ),
        'Order Type': v.optional(OrderTypeSchema),
        OrigCustomerOrderId: v.optional(
          v.pipe(v.string(), v.description('The order ID assigned by the customer')),
        ),
        'Outside RTH': v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            ),
          ),
        ),
        Price: v.optional(v.pipe(v.number(), v.description('The order price'))),
        Quantity: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
        ),
        Side: v.optional(
          v.pipe(v.union([v.literal(1), v.literal(2)]), v.description("Buy = '1', Sell = '2'")),
        ),
        'Time in Force': v.optional(TimeInForceSchema),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            CustomerOrderId: v.string(),
            OrderQty: v.number(),
            OrderType: OrderTypeSchema,
            Price: v.string(),
            Side: v.union([v.literal(1), v.literal(2)]),
            Status: OrderStatusSchema,
            Symbol: v.number(),
            Warning: v.string(),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(v.object({ account: v.string(), CustomerOrderId: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({
            CustomerOrderId: v.string(),
            OrderQty: v.number(),
            OrderType: OrderTypeSchema,
            Price: v.string(),
            Side: v.union([v.literal(1), v.literal(2)]),
            Status: OrderStatusSchema,
            Symbol: v.number(),
            Warning: v.string(),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountPositions: t.procedure
    .input(v.object({ account: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({ AverageCost: v.number(), ContractId: v.number(), Position: v.number() }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountSummary: t.procedure
    .input(v.object({ account: v.string() }))
    .output(
      v.partial(
        v.object({
          Info: v.partial(
            v.object({
              AccountCode: v.string(),
              AccountReady: v.string(),
              AccountType: v.string(),
              Cushion: v.string(),
              DayTradesRemaining: v.string(),
              DayTradesRemainingT: v.string(),
              'DayTradesRemainingT+2': v.string(),
              'DayTradesRemainingT+3': v.string(),
              'DayTradesRemainingT+4': v.string(),
              HighestSeverity: v.string(),
              'Leverage-S': v.string(),
              LookAheadNextChange: v.string(),
              'SegmentTitle-C': v.string(),
              'SegmentTitle-S': v.string(),
              'TradingType-S': v.string(),
              WhatIfPMEnabled: v.string(),
            }),
          ),
          Ledger: v.array(
            v.partial(
              v.object({
                CashBalance: v.number(),
                CashBalanceFXSegment: v.number(),
                CashCumQty: v.number(),
                ExchangeRate: v.number(),
                FutureOptionMarketValue: v.number(),
                FuturePNL: v.number(),
                NetDividend: v.number(),
                NetInterest: v.number(),
                NetLiquidation: v.number(),
                OptionMarketValue: v.number(),
                RealizedPNL: v.number(),
                StockMarketValue: v.number(),
                TotalCashBalance: v.number(),
                UnrealizedPNL: v.number(),
              }),
            ),
          ),
          Summary: v.partial(
            v.object({
              AccruedCash: v.number(),
              'AccruedCash-C': v.number(),
              'AccruedCash-S': v.number(),
              AccruedDividend: v.number(),
              'AccruedDividend-C': v.number(),
              'AccruedDividend-S': v.number(),
              AvailableFunds: v.number(),
              'AvailableFunds-C': v.number(),
              'AvailableFunds-S': v.number(),
              Billable: v.number(),
              'Billable-C': v.number(),
              'Billable-S': v.number(),
              BuyingPower: v.number(),
              EquityWithLoanValue: v.number(),
              'EquityWithLoanValue-C': v.number(),
              'EquityWithLoanValue-S': v.number(),
              ExcessLiquidity: v.number(),
              'ExcessLiquidity-C': v.number(),
              'ExcessLiquidity-S': v.number(),
              FullAvailableFunds: v.number(),
              'FullAvailableFunds-C': v.number(),
              'FullAvailableFunds-S': v.number(),
              FullExcessLiquidity: v.number(),
              'FullExcessLiquidity-C': v.number(),
              'FullExcessLiquidity-S': v.number(),
              FullInitMarginReq: v.number(),
              'FullInitMarginReq-C': v.number(),
              'FullInitMarginReq-S': v.number(),
              FullMaintMarginReq: v.number(),
              'FullMaintMarginReq-C': v.number(),
              'FullMaintMarginReq-S': v.number(),
              GrossPositionValue: v.number(),
              'GrossPositionValue-C': v.number(),
              'GrossPositionValue-S': v.number(),
              IndianStockHaircut: v.number(),
              'IndianStockHaircut-C': v.number(),
              'IndianStockHaircut-S': v.number(),
              InitMarginReq: v.number(),
              'InitMarginReq-C': v.number(),
              'InitMarginReq-S': v.number(),
              InsuredDeposit: v.number(),
              'InsuredDeposit-C': v.number(),
              'InsuredDeposit-S': v.number(),
              LookAheadAvailableFunds: v.number(),
              'LookAheadAvailableFunds-C': v.number(),
              'LookAheadAvailableFunds-S': v.number(),
              LookAheadExcessLiquidity: v.number(),
              'LookAheadExcessLiquidity-C': v.number(),
              'LookAheadExcessLiquidity-S': v.number(),
              LookAheadInitMarginReq: v.number(),
              'LookAheadInitMarginReq-C': v.number(),
              'LookAheadInitMarginReq-S': v.number(),
              LookAheadMaintMarginReq: v.number(),
              'LookAheadMaintMarginReq-C': v.number(),
              'LookAheadMaintMarginReq-S': v.number(),
              MaintMarginReq: v.number(),
              'MaintMarginReq-C': v.number(),
              'MaintMarginReq-S': v.number(),
              NetLiquidation: v.number(),
              'NetLiquidation-C': v.number(),
              'NetLiquidation-S': v.number(),
              NetLiquidationUncertainty: v.number(),
              PASharesValue: v.number(),
              'PASharesValue-C': v.number(),
              'PASharesValue-S': v.number(),
              PostExpirationExcess: v.number(),
              'PostExpirationExcess-C': v.number(),
              'PostExpirationExcess-S': v.number(),
              PostExpirationMargin: v.number(),
              'PostExpirationMargin-C': v.number(),
              'PostExpirationMargin-S': v.number(),
              RegTEquity: v.number(),
              'RegTEquity-S': v.number(),
              RegTMargin: v.number(),
              'RegTMargin-S': v.number(),
              SMA: v.number(),
              'SMA-S': v.number(),
              TotalCashValue: v.number(),
              'TotalCashValue-C': v.number(),
              'TotalCashValue-S': v.number(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountTrades: t.procedure
    .input(v.object({ account: v.string(), body: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({
            AvgPrice: v.number(),
            Commission: v.number(),
            CommissionCurrency: v.string(),
            ContractId: v.number(),
            Currency: v.string(),
            CustomerOrderId: v.number(),
            ExecId: v.string(),
            ExecutionTime: v.string(),
            FilledQuantity: v.number(),
            LastMarket: v.string(),
            ListingExchange: v.string(),
            OrderId: v.string(),
            OrderType: OrderTypeSchema,
            Quantity: v.number(),
            RemainingQuantity: v.number(),
            Side: v.union([v.literal(1), v.literal(2)]),
            Ticker: v.string(),
            TradePrice: v.number(),
            TradeSize: v.number(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
