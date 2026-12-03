import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ account: type('string') }))
    .output(type({ 'accounts?': type('string[]').describe('Unique account id') })),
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
      type({
        account: type('string'),
        'Aux Price?': type('number').describe(
          'Required price to support Stop and Stop Limit orders',
        ),
        'ContractId?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
        ),
        'Currency?': type('string').describe(
          'The currency in which the FX pair trades (only for InstrumentType=CASH)',
        ),
        'CustomerOrderId?': type('string').describe('The order ID assigned by the customer.'),
        'InstrumentType?': type('string').describe('The instrument type of the contract'),
        'ListingExchange?': type('string').describe(
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
        ),
        'Order Type?': OrderTypeSchema,
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Ticker?': type('string').describe('The symbol that identifies the trading product'),
        'Time in Force?': TimeInForceSchema,
      }),
    )
    .output(
      type({
        'Commission?': 'number',
        'CommissionsCurrency?': 'string',
        'EquityWithLoan?': 'number',
        'InitMargin?': 'number',
        'InitMarginBefore?': 'number',
        'MaintMargin?': 'number',
        'MaintMarginBefore?': 'number',
        'MarginCurrency?': 'string',
        'MaxCommissions?': 'number',
        'MinCommissions?': 'number',
      }),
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
    .input(type({ account: type('string') }))
    .output(type(OrderStateSchema).array()),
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
      type({
        account: type('string'),
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
        ),
        'ContractId?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
        ),
        'Currency?': type('string').describe(
          'The currency in which the FX pair trades (only for InstrumentType=CASH)',
        ),
        'CustomerOrderId?': type('string').describe('The order ID assigned by the customer.'),
        'GermanHftAlgo?': type('boolean').describe(
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
        ),
        'InstrumentType?': type('string').describe('The instrument type of the contract'),
        'ListingExchange?': type('string').describe(
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
        ),
        'Mifid2Algo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
        ),
        'Mifid2DecisionMaker?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
        ),
        'Mifid2ExecutionAlgo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
        ),
        'Mifid2ExecutionTrader?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
        ),
        'Order Type?': OrderTypeSchema,
        'OrderRestrictions?': type('number').describe(
          "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
        ),
        'Outside RTH?': type('number').describe(
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
        ),
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Ticker?': type('string').describe('The symbol that identifies the trading product'),
        'Time in Force?': TimeInForceSchema,
      }),
    )
    .output(type(OrderStateSchema).array()),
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
    .input(type({ account: type('string'), CustomerOrderId: type('string') }))
    .output(type(OrderStateSchema).array()),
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
      type({
        account: type('string'),
        CustomerOrderId: type('string'),
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
        ),
        'GermanHftAlgo?': type('boolean').describe(
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
        ),
        'Mifid2Algo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
        ),
        'Mifid2DecisionMaker?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
        ),
        'Mifid2ExecutionAlgo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
        ),
        'Mifid2ExecutionTrader?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
        ),
        'Order Type?': OrderTypeSchema,
        'OrigCustomerOrderId?': type('string').describe('The order ID assigned by the customer'),
        'Outside RTH?': type('number').describe(
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
        ),
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Time in Force?': TimeInForceSchema,
      }),
    )
    .output(
      type(
        type({
          'CustomerOrderId?': 'string',
          'OrderQty?': 'number',
          'OrderType?': OrderTypeSchema,
          'Price?': 'string',
          'Side?': '1 | 2',
          'Status?': OrderStatusSchema,
          'Symbol?': 'number',
          'Warning?': 'string',
        }),
      ).array(),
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
    .input(type({ account: type('string'), CustomerOrderId: type('string') }))
    .output(
      type(
        type({
          'CustomerOrderId?': 'string',
          'OrderQty?': 'number',
          'OrderType?': OrderTypeSchema,
          'Price?': 'string',
          'Side?': '1 | 2',
          'Status?': OrderStatusSchema,
          'Symbol?': 'number',
          'Warning?': 'string',
        }),
      ).array(),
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
    .input(type({ account: type('string') }))
    .output(
      type(
        type({ 'AverageCost?': 'number', 'ContractId?': 'number', 'Position?': 'number' }),
      ).array(),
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
    .input(type({ account: type('string') }))
    .output(
      type({
        'Info?': type({
          'AccountCode?': 'string',
          'AccountReady?': 'string',
          'AccountType?': 'string',
          'Cushion?': 'string',
          'DayTradesRemaining?': 'string',
          'DayTradesRemainingT?': 'string',
          'DayTradesRemainingT+2?': 'string',
          'DayTradesRemainingT+3?': 'string',
          'DayTradesRemainingT+4?': 'string',
          'HighestSeverity?': 'string',
          'Leverage-S?': 'string',
          'LookAheadNextChange?': 'string',
          'SegmentTitle-C?': 'string',
          'SegmentTitle-S?': 'string',
          'TradingType-S?': 'string',
          'WhatIfPMEnabled?': 'string',
        }),
        'Ledger?': type(
          type({
            'CashBalance?': 'number',
            'CashBalanceFXSegment?': 'number',
            'CashCumQty?': 'number',
            'ExchangeRate?': 'number',
            'FutureOptionMarketValue?': 'number',
            'FuturePNL?': 'number',
            'NetDividend?': 'number',
            'NetInterest?': 'number',
            'NetLiquidation?': 'number',
            'OptionMarketValue?': 'number',
            'RealizedPNL?': 'number',
            'StockMarketValue?': 'number',
            'TotalCashBalance?': 'number',
            'UnrealizedPNL?': 'number',
          }),
        ).array(),
        'Summary?': type({
          'AccruedCash?': 'number',
          'AccruedCash-C?': 'number',
          'AccruedCash-S?': 'number',
          'AccruedDividend?': 'number',
          'AccruedDividend-C?': 'number',
          'AccruedDividend-S?': 'number',
          'AvailableFunds?': 'number',
          'AvailableFunds-C?': 'number',
          'AvailableFunds-S?': 'number',
          'Billable?': 'number',
          'Billable-C?': 'number',
          'Billable-S?': 'number',
          'BuyingPower?': 'number',
          'EquityWithLoanValue?': 'number',
          'EquityWithLoanValue-C?': 'number',
          'EquityWithLoanValue-S?': 'number',
          'ExcessLiquidity?': 'number',
          'ExcessLiquidity-C?': 'number',
          'ExcessLiquidity-S?': 'number',
          'FullAvailableFunds?': 'number',
          'FullAvailableFunds-C?': 'number',
          'FullAvailableFunds-S?': 'number',
          'FullExcessLiquidity?': 'number',
          'FullExcessLiquidity-C?': 'number',
          'FullExcessLiquidity-S?': 'number',
          'FullInitMarginReq?': 'number',
          'FullInitMarginReq-C?': 'number',
          'FullInitMarginReq-S?': 'number',
          'FullMaintMarginReq?': 'number',
          'FullMaintMarginReq-C?': 'number',
          'FullMaintMarginReq-S?': 'number',
          'GrossPositionValue?': 'number',
          'GrossPositionValue-C?': 'number',
          'GrossPositionValue-S?': 'number',
          'IndianStockHaircut?': 'number',
          'IndianStockHaircut-C?': 'number',
          'IndianStockHaircut-S?': 'number',
          'InitMarginReq?': 'number',
          'InitMarginReq-C?': 'number',
          'InitMarginReq-S?': 'number',
          'InsuredDeposit?': 'number',
          'InsuredDeposit-C?': 'number',
          'InsuredDeposit-S?': 'number',
          'LookAheadAvailableFunds?': 'number',
          'LookAheadAvailableFunds-C?': 'number',
          'LookAheadAvailableFunds-S?': 'number',
          'LookAheadExcessLiquidity?': 'number',
          'LookAheadExcessLiquidity-C?': 'number',
          'LookAheadExcessLiquidity-S?': 'number',
          'LookAheadInitMarginReq?': 'number',
          'LookAheadInitMarginReq-C?': 'number',
          'LookAheadInitMarginReq-S?': 'number',
          'LookAheadMaintMarginReq?': 'number',
          'LookAheadMaintMarginReq-C?': 'number',
          'LookAheadMaintMarginReq-S?': 'number',
          'MaintMarginReq?': 'number',
          'MaintMarginReq-C?': 'number',
          'MaintMarginReq-S?': 'number',
          'NetLiquidation?': 'number',
          'NetLiquidation-C?': 'number',
          'NetLiquidation-S?': 'number',
          'NetLiquidationUncertainty?': 'number',
          'PASharesValue?': 'number',
          'PASharesValue-C?': 'number',
          'PASharesValue-S?': 'number',
          'PostExpirationExcess?': 'number',
          'PostExpirationExcess-C?': 'number',
          'PostExpirationExcess-S?': 'number',
          'PostExpirationMargin?': 'number',
          'PostExpirationMargin-C?': 'number',
          'PostExpirationMargin-S?': 'number',
          'RegTEquity?': 'number',
          'RegTEquity-S?': 'number',
          'RegTMargin?': 'number',
          'RegTMargin-S?': 'number',
          'SMA?': 'number',
          'SMA-S?': 'number',
          'TotalCashValue?': 'number',
          'TotalCashValue-C?': 'number',
          'TotalCashValue-S?': 'number',
        }),
      }),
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
    .input(type({ account: type('string') }))
    .output(
      type(
        type({
          'AvgPrice?': 'number',
          'Commission?': 'number',
          'CommissionCurrency?': 'string',
          'ContractId?': 'number',
          'Currency?': 'string',
          'CustomerOrderId?': 'number',
          'ExecId?': 'string',
          'ExecutionTime?': 'string',
          'FilledQuantity?': 'number',
          'LastMarket?': 'string',
          'ListingExchange?': 'string',
          'OrderId?': 'string',
          'OrderType?': OrderTypeSchema,
          'Quantity?': 'number',
          'RemainingQuantity?': 'number',
          'Side?': '1 | 2',
          'Ticker?': 'string',
          'TradePrice?': 'number',
          'TradeSize?': 'number',
        }),
      ).array(),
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
      type(
        type({
          'Complete?': 'boolean',
          'ConId?': 'number',
          'mapping?': type(
            type({ 'bit?': 'number', 'code?': 'string', 'exchange?': 'string' }),
          ).array(),
        }),
      ).array(),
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
      type(
        type({
          'conid?': type('number').describe(
            'The internal IB identifier for the trading product specified as an integer.',
          ),
          'currency?': type('string').describe('The currency in which the given pair trades.'),
          'exchange?': type('string').describe(
            'The exchange on which the trading product is listed (required for type=STK).',
          ),
          'symbol?': type('string').describe('The symbol that identifies the trading product.'),
          'type?': type('string').describe('The instrument type of the contract (CASH).'),
        }),
      ).array(),
    )
    .output(
      type(
        type({
          'Bid?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
          'Closing?': type({ 'price?': 'number' }),
          'Complete?': 'boolean',
          'Conid?': 'string',
          'Offer?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
          'Temporality?': type('0 | 1').describe('0 = Real time data\n1 = Delayed data\n'),
          'Trade?': type({
            'market?': 'number',
            'price?': 'number',
            'size?': 'number',
            'time?': 'number',
          }),
        }),
      ).array(),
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
      type({
        'oauth_consumer_key?': type('string').describe(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
        'oauth_nonce?': type('string').describe(
          'A random string uniquely generated for each request.',
        ),
        'oauth_signature?': type('string').describe(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
        'oauth_signature_method?': type('string').describe(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
        'oauth_timestamp?': type('string').describe(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
        'oauth_token?': type('string').describe(
          'The request token obtained from IB via /request_token.',
        ),
        'oauth_verifier?': type('string').describe(
          'The verification code received from IB after the user has granted authorization.',
        ),
      }),
    )
    .output(type({ 'oauth_token?': 'string', 'oauth_token_secret?': 'string' })),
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
      type({
        'diffie_hellman_challenge?': type('string').describe(
          'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
        ),
        'oauth_consumer_key?': type('string').describe(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
        'oauth_nonce?': type('string').describe(
          'A random string uniquely generated for each request.',
        ),
        'oauth_signature?': type('string').describe(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
        'oauth_signature_method?': type('string').describe(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
        'oauth_timestamp?': type('string').describe(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
        'oauth_token?': type('string').describe(
          'The request token obtained from IB via /request_token.',
        ),
      }),
    )
    .output(
      type({ 'diffie_hellman_response?': 'string', 'live_session_token_signature?': 'string' }),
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
      type({
        'oauth_callback?': type('string').describe(
          "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
        ),
        'oauth_consumer_key?': type('string').describe(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
        'oauth_nonce?': type('string').describe(
          'A random string uniquely generated for each request.',
        ),
        'oauth_signature?': type('string').describe(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
        'oauth_signature_method?': type('string').describe(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
        'oauth_timestamp?': type('string').describe(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
      }),
    )
    .output(type({ 'oauth_token?': 'string' })),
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
      type({
        'conid?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer.',
        ),
        'currency?': type('string').describe('The currency in which the given pair trades.'),
        'exchange?': type('string').describe(
          'The exchange on which the trading product is listed (required for type=STK).',
        ),
        'symbol?': type('string').describe('The symbol that identifies the trading product.'),
        'type?': type('string').describe('The instrument type of the contract (CASH).'),
      }),
    )
    .output(
      type(
        type({
          'CompanyName?': 'string',
          'ContractId?': 'number',
          'Currency?': 'string',
          'Exchange?': 'string',
          'SecurityType?': 'string',
          'Ticker?': 'string',
        }),
      ).array(),
    ),
}
