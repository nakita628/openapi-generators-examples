import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Account & Portfolio'],
      summary: 'Brokerage Accounts',
      description: 'Allows the caller to request a list of accounts associated with the session.',
      successDescription: 'An array of accounts',
    })
    .input(v.object({ account: v.string() }))
    .output(
      v.partial(
        v.object({ accounts: v.pipe(v.array(v.string()), v.description('Unique account id')) }),
      ),
    ),
  postAccountsAccountOrderImpact: oc
    .route({
      method: 'POST',
      path: '/accounts/{account}/order_impact',
      tags: ['Order Margin Requirements'],
      summary: 'Return margin impact info',
      description:
        'This endpoint allows the consumer to check the impact that an order would have on the account, including margin, NLV and estimated commission costs.\nTo specify the contract, you provide a value for the ContractId field, OR Ticker/ListingExchange/InstrumentType=STK for stocks OR Ticker/Currency/InstrumentType=CASH for FX.\n',
      successDescription: 'Order impact info',
    })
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
    ),
  getAccountsAccountOrders: oc
    .route({
      method: 'GET',
      path: '/accounts/{account}/orders',
      tags: ['Orders'],
      summary: 'Open Orders',
      description: 'Returns a list of orders for the account passed in the URL',
      successDescription: 'Returns a list of orders for the indicated account',
    })
    .input(v.object({ account: v.string() }))
    .output(v.array(OrderStateSchema)),
  postAccountsAccountOrders: oc
    .route({
      method: 'POST',
      path: '/accounts/{account}/orders',
      tags: ['Orders'],
      summary: 'Place Order',
      description: 'Places order',
      successDescription: 'Returns order status information',
    })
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
    .output(v.array(OrderStateSchema)),
  getAccountsAccountOrdersCustomerOrderId: oc
    .route({
      method: 'GET',
      path: '/accounts/{account}/orders/{CustomerOrderId}',
      tags: ['Orders'],
      summary: 'Return specific order info',
      description:
        'Returns the order with the referenced Customer Order ID for the account passed in the URL.',
      successDescription: 'Returns order status information',
    })
    .input(v.object({ account: v.string(), CustomerOrderId: v.string() }))
    .output(v.array(OrderStateSchema)),
  putAccountsAccountOrdersCustomerOrderId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{account}/orders/{CustomerOrderId}',
      tags: ['Orders'],
      summary: 'Modify Order',
      description:
        'Allows the caller to modify the order with the referenced Customer Order ID specified in the URL. A separate Customer Order ID must be provided in the request body for the modification.',
      successDescription: 'Result of order modification attempt',
    })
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
    ),
  deleteAccountsAccountOrdersCustomerOrderId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{account}/orders/{CustomerOrderId}',
      tags: ['Orders'],
      summary: 'Cancel Order',
      description:
        'Cancels the order with the referenced Customer Order ID for the account passed in the URL.',
      successDescription: 'Returns result of cancellation attempt',
    })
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
    ),
  getAccountsAccountPositions: oc
    .route({
      method: 'GET',
      path: '/accounts/{account}/positions',
      tags: ['Account & Portfolio'],
      summary: 'Account Positions',
      description: 'Returns a list of positions for the indicated account. ',
      successDescription: 'Returns a list of positions for the indicated account',
    })
    .input(v.object({ account: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({ AverageCost: v.number(), ContractId: v.number(), Position: v.number() }),
        ),
      ),
    ),
  getAccountsAccountSummary: oc
    .route({
      method: 'GET',
      path: '/accounts/{account}/summary',
      tags: ['Account & Portfolio'],
      summary: 'Account Values Summary',
      description:
        'Returns a list of account and margin balances associated with the account passed in the URL',
      successDescription:
        'Returns object for account summary with multiple properties. \nA property is sufficed with -c if it provides commodity value, -s if it provides security value, and -c if its UKL segment value. \n"These values correspond to the TWS Account Window: https://www.interactivebrokers.com/en/software/tws/usersguidebook/realtimeactivitymonitoring/account_window.htm"\n',
    })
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
    ),
  getAccountsAccountTrades: oc
    .route({
      method: 'GET',
      path: '/accounts/{account}/trades',
      tags: ['Trades'],
      summary: 'Returns trades in account',
      description:
        "Returns a list of trades for the account starting at the given 'since' date to the current time (now()). Timezone is UTC. Any request with a future since date or going further than one week will result in an HTTP 400 bad request response. Calling /trades without since will return all trades for the past 24 hours.\n",
      successDescription: 'List of Trades',
    })
    .input(v.object({ account: v.string() }))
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
    ),
  getMarketdataExchangeComponents: oc
    .route({
      method: 'GET',
      path: '/marketdata/exchange_components',
      tags: ['Market Data'],
      summary: 'Exchange Components',
      description:
        "This endpoint provides a bit mapping for the bid/ask/last 'market' values in the snapshot response. ",
      successDescription: 'Exchange Components',
    })
    .output(
      v.array(
        v.partial(
          v.object({
            Complete: v.boolean(),
            ConId: v.number(),
            mapping: v.array(
              v.partial(v.object({ bit: v.number(), code: v.string(), exchange: v.string() })),
            ),
          }),
        ),
      ),
    ),
  getMarketdataSnapshot: oc
    .route({
      method: 'GET',
      path: '/marketdata/snapshot',
      tags: ['Market Data'],
      summary: 'Market Data Snapshot',
      description:
        "This endpoint allows the consumer to request a market data snapshot for one or more trading products. \nConsumers need to provide unique identifiers (conids) for the products in the IB product database (retrievable using the /secdef endpoint). The 'market' values are integers whose bits indicate the exchange(s) making up the quote. \n\nThe mapping of bit to exchange is obtained from the marketdata/exchange_component endpoint. For example, if a bid has a 'market' value of 5 and the exchange_component result has the map \n0 => NYSE, 1 => ISLAND, 2 => ARCA then the exchanges contributing to the bid size are NYSE and ARCA. \n\nSimilarly, if market=2, then only ISLAND is contributing.\n",
      successDescription: 'Financial Instrument Definition',
    })
    .input(
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.number(),
              v.description(
                'The internal IB identifier for the trading product specified as an integer.',
              ),
            ),
            currency: v.pipe(
              v.string(),
              v.description('The currency in which the given pair trades.'),
            ),
            exchange: v.pipe(
              v.string(),
              v.description(
                'The exchange on which the trading product is listed (required for type=STK).',
              ),
            ),
            symbol: v.pipe(
              v.string(),
              v.description('The symbol that identifies the trading product.'),
            ),
            type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
          }),
        ),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Bid: v.partial(v.object({ market: v.number(), price: v.number(), size: v.number() })),
            Closing: v.partial(v.object({ price: v.number() })),
            Complete: v.boolean(),
            Conid: v.string(),
            Offer: v.partial(v.object({ market: v.number(), price: v.number(), size: v.number() })),
            Temporality: v.pipe(
              v.union([v.literal(0), v.literal(1)]),
              v.description('0 = Real time data\n1 = Delayed data\n'),
            ),
            Trade: v.partial(
              v.object({
                market: v.number(),
                price: v.number(),
                size: v.number(),
                time: v.number(),
              }),
            ),
          }),
        ),
      ),
    ),
  postOauthAccessToken: oc
    .route({
      method: 'POST',
      path: '/oauth/access_token',
      tags: ['OAuth'],
      summary: 'Obtain a access token',
      description:
        'Obtain an access token using the request token and the verification code you received after the user provided authorization. See section 6.3 of the OAuth v1.0a specification for more details. \n',
      successDescription: 'Access token and token secret',
    })
    .input(
      v.partial(
        v.object({
          oauth_consumer_key: v.pipe(
            v.string(),
            v.description(
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            ),
          ),
          oauth_nonce: v.pipe(
            v.string(),
            v.description('A random string uniquely generated for each request.'),
          ),
          oauth_signature: v.pipe(
            v.string(),
            v.description(
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            ),
          ),
          oauth_signature_method: v.pipe(
            v.string(),
            v.description(
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            ),
          ),
          oauth_timestamp: v.pipe(
            v.string(),
            v.description(
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            ),
          ),
          oauth_token: v.pipe(
            v.string(),
            v.description('The request token obtained from IB via /request_token.'),
          ),
          oauth_verifier: v.pipe(
            v.string(),
            v.description(
              'The verification code received from IB after the user has granted authorization.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ oauth_token: v.string(), oauth_token_secret: v.string() }))),
  postOauthLiveSessionToken: oc
    .route({
      method: 'POST',
      path: '/oauth/live_session_token',
      tags: ['OAuth'],
      summary: 'Obtain a live session token',
      description:
        'In order to access protected IB resources, a live session token is required. This endpoint allows consumers to obtain a live session token to access these resources using an OAuth access token and the Diffie-Hellman prime and generator supplied during the registration process.\nNote this is an additional IB-specific step, and not part of the OAuth v1.0a specification. Please refer to the "OAuth at Interactive Brokers" document for more details.  https://www.interactivebrokers.com/webtradingapi/oauth.pdf\n',
      successDescription: 'DH response',
    })
    .input(
      v.partial(
        v.object({
          diffie_hellman_challenge: v.pipe(
            v.string(),
            v.description(
              'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
            ),
          ),
          oauth_consumer_key: v.pipe(
            v.string(),
            v.description(
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            ),
          ),
          oauth_nonce: v.pipe(
            v.string(),
            v.description('A random string uniquely generated for each request.'),
          ),
          oauth_signature: v.pipe(
            v.string(),
            v.description(
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            ),
          ),
          oauth_signature_method: v.pipe(
            v.string(),
            v.description(
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            ),
          ),
          oauth_timestamp: v.pipe(
            v.string(),
            v.description(
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            ),
          ),
          oauth_token: v.pipe(
            v.string(),
            v.description('The request token obtained from IB via /request_token.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ diffie_hellman_response: v.string(), live_session_token_signature: v.string() }),
      ),
    ),
  postOauthRequestToken: oc
    .route({
      method: 'POST',
      path: '/oauth/request_token',
      tags: ['OAuth'],
      summary: 'Obtain a request token',
      description:
        'Obtain a request token. See section 6.1 of the OAuth v1.0a specification for more information. http://oauth.net/core/1.0a/#auth_step1\n\nNote we do not return an oauth_token_secret in the response as we are using RSA signatures rather than PLAINTEXT authentication. \n',
      successDescription: 'OAuth token',
    })
    .input(
      v.partial(
        v.object({
          oauth_callback: v.pipe(
            v.string(),
            v.description(
              "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
            ),
          ),
          oauth_consumer_key: v.pipe(
            v.string(),
            v.description(
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            ),
          ),
          oauth_nonce: v.pipe(
            v.string(),
            v.description('A random string uniquely generated for each request.'),
          ),
          oauth_signature: v.pipe(
            v.string(),
            v.description(
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            ),
          ),
          oauth_signature_method: v.pipe(
            v.string(),
            v.description(
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            ),
          ),
          oauth_timestamp: v.pipe(
            v.string(),
            v.description(
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ oauth_token: v.string() }))),
  getSecdef: oc
    .route({
      method: 'GET',
      path: '/secdef',
      tags: ['Financial Instrument Definitions'],
      summary: 'Get security definition',
      description:
        'Fields that compose security definition. Allowed combinations,\n(1) type and symbol and currency, or\n(2) type, symbol, exchange, and currency, or\n(3) conid\n',
      successDescription: 'Financial Instrument Definition',
    })
    .input(
      v.partial(
        v.object({
          conid: v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer.',
            ),
          ),
          currency: v.pipe(
            v.string(),
            v.description('The currency in which the given pair trades.'),
          ),
          exchange: v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (required for type=STK).',
            ),
          ),
          symbol: v.pipe(
            v.string(),
            v.description('The symbol that identifies the trading product.'),
          ),
          type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
        }),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            CompanyName: v.string(),
            ContractId: v.number(),
            Currency: v.string(),
            Exchange: v.string(),
            SecurityType: v.string(),
            Ticker: v.string(),
          }),
        ),
      ),
    ),
}
