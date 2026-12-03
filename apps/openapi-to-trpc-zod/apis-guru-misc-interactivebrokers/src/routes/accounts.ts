import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(z.object({ account: z.string() }))
    .output(
      z.object({
        accounts: z.array(z.string()).meta({ description: 'Unique account id' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountOrderImpact: t.procedure
    .input(
      z.object({
        account: z.string(),
        'Aux Price': z
          .number()
          .meta({ description: 'Required price to support Stop and Stop Limit orders' })
          .exactOptional(),
        ContractId: z
          .number()
          .meta({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          })
          .exactOptional(),
        Currency: z
          .string()
          .meta({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer.' })
          .exactOptional(),
        InstrumentType: z
          .string()
          .meta({ description: 'The instrument type of the contract' })
          .exactOptional(),
        ListingExchange: z
          .string()
          .meta({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        Ticker: z
          .string()
          .meta({ description: 'The symbol that identifies the trading product' })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        Commission: z.number().exactOptional(),
        CommissionsCurrency: z.string().exactOptional(),
        EquityWithLoan: z.number().exactOptional(),
        InitMargin: z.number().exactOptional(),
        InitMarginBefore: z.number().exactOptional(),
        MaintMargin: z.number().exactOptional(),
        MaintMarginBefore: z.number().exactOptional(),
        MarginCurrency: z.string().exactOptional(),
        MaxCommissions: z.number().exactOptional(),
        MinCommissions: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountOrders: t.procedure
    .input(z.object({ account: z.string() }))
    .output(z.array(OrderStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountOrders: t.procedure
    .input(
      z.object({
        account: z.string(),
        'Aux Price': z
          .number()
          .meta({ description: 'Required Price to support Stop and Stop Limit orders' })
          .exactOptional(),
        ContractId: z
          .number()
          .meta({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          })
          .exactOptional(),
        Currency: z
          .string()
          .meta({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer.' })
          .exactOptional(),
        GermanHftAlgo: z
          .boolean()
          .meta({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          })
          .exactOptional(),
        InstrumentType: z
          .string()
          .meta({ description: 'The instrument type of the contract' })
          .exactOptional(),
        ListingExchange: z
          .string()
          .meta({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          })
          .exactOptional(),
        Mifid2Algo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          })
          .exactOptional(),
        Mifid2DecisionMaker: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          })
          .exactOptional(),
        Mifid2ExecutionAlgo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          })
          .exactOptional(),
        Mifid2ExecutionTrader: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        OrderRestrictions: z
          .number()
          .meta({
            description:
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
          })
          .exactOptional(),
        'Outside RTH': z
          .number()
          .meta({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          })
          .exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        Ticker: z
          .string()
          .meta({ description: 'The symbol that identifies the trading product' })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    )
    .output(z.array(OrderStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(z.object({ account: z.string(), CustomerOrderId: z.string() }))
    .output(z.array(OrderStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(
      z.object({
        account: z.string(),
        CustomerOrderId: z.string(),
        'Aux Price': z
          .number()
          .meta({ description: 'Required Price to support Stop and Stop Limit orders' })
          .exactOptional(),
        GermanHftAlgo: z
          .boolean()
          .meta({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          })
          .exactOptional(),
        Mifid2Algo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          })
          .exactOptional(),
        Mifid2DecisionMaker: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          })
          .exactOptional(),
        Mifid2ExecutionAlgo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          })
          .exactOptional(),
        Mifid2ExecutionTrader: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        OrigCustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer' })
          .exactOptional(),
        'Outside RTH': z
          .number()
          .meta({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          })
          .exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          CustomerOrderId: z.string().exactOptional(),
          OrderQty: z.number().exactOptional(),
          OrderType: OrderTypeSchema.exactOptional(),
          Price: z.string().exactOptional(),
          Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
          Status: OrderStatusSchema.exactOptional(),
          Symbol: z.number().exactOptional(),
          Warning: z.string().exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(z.object({ account: z.string(), CustomerOrderId: z.string() }))
    .output(
      z.array(
        z.object({
          CustomerOrderId: z.string().exactOptional(),
          OrderQty: z.number().exactOptional(),
          OrderType: OrderTypeSchema.exactOptional(),
          Price: z.string().exactOptional(),
          Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
          Status: OrderStatusSchema.exactOptional(),
          Symbol: z.number().exactOptional(),
          Warning: z.string().exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountPositions: t.procedure
    .input(z.object({ account: z.string() }))
    .output(
      z.array(
        z.object({
          AverageCost: z.number().exactOptional(),
          ContractId: z.number().exactOptional(),
          Position: z.number().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountSummary: t.procedure
    .input(z.object({ account: z.string() }))
    .output(
      z.object({
        Info: z
          .object({
            AccountCode: z.string().exactOptional(),
            AccountReady: z.string().exactOptional(),
            AccountType: z.string().exactOptional(),
            Cushion: z.string().exactOptional(),
            DayTradesRemaining: z.string().exactOptional(),
            DayTradesRemainingT: z.string().exactOptional(),
            'DayTradesRemainingT+2': z.string().exactOptional(),
            'DayTradesRemainingT+3': z.string().exactOptional(),
            'DayTradesRemainingT+4': z.string().exactOptional(),
            HighestSeverity: z.string().exactOptional(),
            'Leverage-S': z.string().exactOptional(),
            LookAheadNextChange: z.string().exactOptional(),
            'SegmentTitle-C': z.string().exactOptional(),
            'SegmentTitle-S': z.string().exactOptional(),
            'TradingType-S': z.string().exactOptional(),
            WhatIfPMEnabled: z.string().exactOptional(),
          })
          .exactOptional(),
        Ledger: z
          .array(
            z.object({
              CashBalance: z.number().exactOptional(),
              CashBalanceFXSegment: z.number().exactOptional(),
              CashCumQty: z.number().exactOptional(),
              ExchangeRate: z.number().exactOptional(),
              FutureOptionMarketValue: z.number().exactOptional(),
              FuturePNL: z.number().exactOptional(),
              NetDividend: z.number().exactOptional(),
              NetInterest: z.number().exactOptional(),
              NetLiquidation: z.number().exactOptional(),
              OptionMarketValue: z.number().exactOptional(),
              RealizedPNL: z.number().exactOptional(),
              StockMarketValue: z.number().exactOptional(),
              TotalCashBalance: z.number().exactOptional(),
              UnrealizedPNL: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        Summary: z
          .object({
            AccruedCash: z.number().exactOptional(),
            'AccruedCash-C': z.number().exactOptional(),
            'AccruedCash-S': z.number().exactOptional(),
            AccruedDividend: z.number().exactOptional(),
            'AccruedDividend-C': z.number().exactOptional(),
            'AccruedDividend-S': z.number().exactOptional(),
            AvailableFunds: z.number().exactOptional(),
            'AvailableFunds-C': z.number().exactOptional(),
            'AvailableFunds-S': z.number().exactOptional(),
            Billable: z.number().exactOptional(),
            'Billable-C': z.number().exactOptional(),
            'Billable-S': z.number().exactOptional(),
            BuyingPower: z.number().exactOptional(),
            EquityWithLoanValue: z.number().exactOptional(),
            'EquityWithLoanValue-C': z.number().exactOptional(),
            'EquityWithLoanValue-S': z.number().exactOptional(),
            ExcessLiquidity: z.number().exactOptional(),
            'ExcessLiquidity-C': z.number().exactOptional(),
            'ExcessLiquidity-S': z.number().exactOptional(),
            FullAvailableFunds: z.number().exactOptional(),
            'FullAvailableFunds-C': z.number().exactOptional(),
            'FullAvailableFunds-S': z.number().exactOptional(),
            FullExcessLiquidity: z.number().exactOptional(),
            'FullExcessLiquidity-C': z.number().exactOptional(),
            'FullExcessLiquidity-S': z.number().exactOptional(),
            FullInitMarginReq: z.number().exactOptional(),
            'FullInitMarginReq-C': z.number().exactOptional(),
            'FullInitMarginReq-S': z.number().exactOptional(),
            FullMaintMarginReq: z.number().exactOptional(),
            'FullMaintMarginReq-C': z.number().exactOptional(),
            'FullMaintMarginReq-S': z.number().exactOptional(),
            GrossPositionValue: z.number().exactOptional(),
            'GrossPositionValue-C': z.number().exactOptional(),
            'GrossPositionValue-S': z.number().exactOptional(),
            IndianStockHaircut: z.number().exactOptional(),
            'IndianStockHaircut-C': z.number().exactOptional(),
            'IndianStockHaircut-S': z.number().exactOptional(),
            InitMarginReq: z.number().exactOptional(),
            'InitMarginReq-C': z.number().exactOptional(),
            'InitMarginReq-S': z.number().exactOptional(),
            InsuredDeposit: z.number().exactOptional(),
            'InsuredDeposit-C': z.number().exactOptional(),
            'InsuredDeposit-S': z.number().exactOptional(),
            LookAheadAvailableFunds: z.number().exactOptional(),
            'LookAheadAvailableFunds-C': z.number().exactOptional(),
            'LookAheadAvailableFunds-S': z.number().exactOptional(),
            LookAheadExcessLiquidity: z.number().exactOptional(),
            'LookAheadExcessLiquidity-C': z.number().exactOptional(),
            'LookAheadExcessLiquidity-S': z.number().exactOptional(),
            LookAheadInitMarginReq: z.number().exactOptional(),
            'LookAheadInitMarginReq-C': z.number().exactOptional(),
            'LookAheadInitMarginReq-S': z.number().exactOptional(),
            LookAheadMaintMarginReq: z.number().exactOptional(),
            'LookAheadMaintMarginReq-C': z.number().exactOptional(),
            'LookAheadMaintMarginReq-S': z.number().exactOptional(),
            MaintMarginReq: z.number().exactOptional(),
            'MaintMarginReq-C': z.number().exactOptional(),
            'MaintMarginReq-S': z.number().exactOptional(),
            NetLiquidation: z.number().exactOptional(),
            'NetLiquidation-C': z.number().exactOptional(),
            'NetLiquidation-S': z.number().exactOptional(),
            NetLiquidationUncertainty: z.number().exactOptional(),
            PASharesValue: z.number().exactOptional(),
            'PASharesValue-C': z.number().exactOptional(),
            'PASharesValue-S': z.number().exactOptional(),
            PostExpirationExcess: z.number().exactOptional(),
            'PostExpirationExcess-C': z.number().exactOptional(),
            'PostExpirationExcess-S': z.number().exactOptional(),
            PostExpirationMargin: z.number().exactOptional(),
            'PostExpirationMargin-C': z.number().exactOptional(),
            'PostExpirationMargin-S': z.number().exactOptional(),
            RegTEquity: z.number().exactOptional(),
            'RegTEquity-S': z.number().exactOptional(),
            RegTMargin: z.number().exactOptional(),
            'RegTMargin-S': z.number().exactOptional(),
            SMA: z.number().exactOptional(),
            'SMA-S': z.number().exactOptional(),
            TotalCashValue: z.number().exactOptional(),
            'TotalCashValue-C': z.number().exactOptional(),
            'TotalCashValue-S': z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountTrades: t.procedure
    .input(z.object({ account: z.string(), body: z.string() }))
    .output(
      z.array(
        z.object({
          AvgPrice: z.number().exactOptional(),
          Commission: z.number().exactOptional(),
          CommissionCurrency: z.string().exactOptional(),
          ContractId: z.number().exactOptional(),
          Currency: z.string().exactOptional(),
          CustomerOrderId: z.number().exactOptional(),
          ExecId: z.string().exactOptional(),
          ExecutionTime: z.string().exactOptional(),
          FilledQuantity: z.number().exactOptional(),
          LastMarket: z.string().exactOptional(),
          ListingExchange: z.string().exactOptional(),
          OrderId: z.string().exactOptional(),
          OrderType: OrderTypeSchema.exactOptional(),
          Quantity: z.number().exactOptional(),
          RemainingQuantity: z.number().exactOptional(),
          Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
          Ticker: z.string().exactOptional(),
          TradePrice: z.number().exactOptional(),
          TradeSize: z.number().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
