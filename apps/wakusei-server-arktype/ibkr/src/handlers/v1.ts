import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountAttributesSchema,
  AccountSummaryResponseSchema,
  AdvancedOrderRejectSchema,
  AlertActivationResponseSchema,
  AlertCreationResponseSchema,
  AlertDeletionResponseSchema,
  AlertDetailsSchema,
  AlertsSchema,
  AlgosResponseSchema,
  AllocationGroupSchema,
  AllocationGroupsSchema,
  AllocationMethodSchema,
  AllocationResponseSchema,
  AvailableFundsResponseSchema,
  BondFiltersResponseSchema,
  BrokerageSessionInitRequestSchema,
  BrokerageSessionStatusSchema,
  CashAnalyzerResponseSchema,
  CategoryTreeResponseSchema,
  ComboPositionResponseSchema,
  ContractInfoSchema,
  ContractRulesSchema,
  CurrencyPairsSchema,
  DeliveryOptionsSchema,
  DetailedContractInformationSchema,
  DisclaimerInfoSchema,
  DynAccountSearchResponseSchema,
  FeaturesSchema,
  ForecastDetailsResponseSchema,
  ForecastMarketResponseSchema,
  ForecastRulesResponseSchema,
  ForecastSchedulesResponseSchema,
  FyiEnableDeviceOptionSchema,
  FyiSettingsSchema,
  FyiVTSchema,
  GetInvestedAccountsSummarySchema,
  IndividualPositionArraySchema,
  IndividualPositionSchema,
  IserverHistoryBidAskResponseSchema,
  IserverHistoryLastResponseSchema,
  IserverHistoryMidpointResponseSchema,
  IserverScannerParamsSchema,
  IserverScannerRunRequestSchema,
  IserverScannerRunResponseSchema,
  IserverSnapshotSchema,
  LedgerSchema,
  LiveOrdersResponseSchema,
  MdFieldsSchema,
  ModelListResponseSchema,
  ModelPositionResponseSchema,
  ModelPresetsResponseSchema,
  ModelSummaryResponseSchema,
  NotificationReadAcknowledgeSchema,
  NotificationsSchema,
  OrderCancelSuccessSchema,
  OrderPreviewSchema,
  OrderReplyMessageSchema,
  OrderReplyNotFoundSchema,
  OrderStatusSchema,
  OrderSubmitErrorSchema,
  OrderSubmitSuccessSchema,
  PerformanceResponseSchema,
  PnlPartitionedResponseSchema,
  Portfolio2PositionsSchema,
  PortfolioAllocationsSchema,
  PortfolioSummarySchema,
  PresetsSchema,
  RebalanceAllocationPreviewSchema,
  RebalanceSubscriptionResponseSchema,
  ScheduleResponseSchema,
  SecDefInfoResponseSchema,
  SecdefSearchResponseSchema,
  SetAccountResponseSchema,
  SignatureAndOwnersSchema,
  SingleOrderSubmissionRequestSchema,
  SingleWatchlistSchema,
  SsoValidateResponseSchema,
  StocksSchema,
  SubAccountsSchema,
  Subaccounts2ResponseSchema,
  SummaryMarketValueResponseSchema,
  SummaryOfAccountBalancesResponseSchema,
  SummaryOfAccountMarginResponseSchema,
  TickleResponseSchema,
  TradesResponseSchema,
  TradingScheduleSchema,
  TransactionsResponseSchema,
  TrsrvSecDefResponseSchema,
  TwsInvestDivestResponseSchema,
  TypecodesSchema,
  UserAccountsResponseSchema,
  UtcDateTimeSchema,
  WatchlistDeleteSuccessSchema,
  WatchlistsResponseSchema,
} from '../components'

export const postV1ApiFaFaPresetGet = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/fa-preset/get',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Get Model Preset',
    description: 'Get the preset behavior for model rebalancing.',
    successDescription: 'Successfully retrieve preset details',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    }),
  )
  .output(ModelPresetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaFaPresetSave = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/fa-preset/save',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Set Model Preset',
    description: 'Set the preset behavior for models.',
    successDescription: 'Successfully retrieve preset details',
  })
  .input(ModelPresetsResponseSchema)
  .output(
    type({
      'error?': type('string').describe('Report the behavior when attempting to save.'),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaIsFullMaster = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/is-full-master',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Is Full Master Account',
    description:
      'Determine whether the authenticated advisor account is a full master account (i.e. has full authority to create and manage models, invest sub-accounts, and submit transfers).\nNOTE - This endpoint does not accept a `model` parameter. Supplying one has been observed to return `400 Bad Request` on live traffic.\n',
    successDescription: 'Successfully retrieved the full-master status of the account.',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    }),
  )
  .output(
    type({
      'isFullMaster?': type('boolean').describe(
        'True if the authenticated advisor is a full master account.',
      ),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelAccountsDetails = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/accounts-details',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Get Models Accounts',
    description: 'Request all accounts held within a model.',
    successDescription: 'Successfully retrieve account details of in a model.',
  })
  .input(
    type({
      'calcPnls?': type('boolean').describe('Determine if Profit and Loss values'),
      'model?': type('string').describe('Request model to pull account details from.'),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    }),
  )
  .output(
    type({
      'accountInfoList?': type(
        type({
          'account?': type('string').describe('Account identifier.'),
          'accountImbalance?': type('string').describe(
            "Account's imbalance from the target allocation.",
          ),
          'alias?': type('string').describe('Account alias.'),
          'baseCcyAccount?': type('string').describe('Base currency of the account.'),
          'costBasis?': type('string').describe('Cost basis.'),
          'exchangeRate?': type('number').describe(
            'Exchange rate of the account base currency to the model base currency.',
          ),
          'nlv?': type('string').describe('The net liquidation value of the instrument.'),
          'numInstrumentsOutsideRange?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The number of instruments held by the account outside of the alloted range from the presets.',
            ),
          'unrealizedPnL?': type('string').describe(
            'The unrealized profit and loss of the model within the account.',
          ),
        }),
      )
        .array()
        .describe('Collection of accounts held in the model.'),
      'baseCcyMaster?': type('string').describe('Base currency of the model.'),
      'model?': type('string').describe('Model retrieving accounts from.'),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier for the request.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelCashAnalyzer = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/cash-analyzer',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Model Cash Analyzer',
    description:
      'Run the model cash analyzer to review pending cash transfers, FX conversion orders, and any margin warnings that would result from the currently pending model allocation plan.\n',
    successDescription: 'Successfully retrieved the cash analyzer summary.',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    }),
  )
  .output(CashAnalyzerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelInvestDivest = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/invest-divest',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Invest Account Into Model',
    description:
      'Submit invest or divest instructions for one or more accounts into a **single** destination model, with a **per-account** cash amount. Each entry in `accountList` pairs an account identifier with the individual `amtToInvest` value applied to that account (positive to invest, negative to divest).\n\nConstraints and comparison to `/fa/model/tws-invest-divest`:\n * Only a **single model** may be targeted per request (the top-level `model`\n   field). To invest into multiple models in one call, use\n   `/fa/model/tws-invest-divest` and its `modelList`.\n * The model must be denominated in a **single currency**; multi-currency\n   models are not supported by this endpoint. Use `/fa/model/tws-invest-divest`\n   for models holding instruments across multiple currencies.\n * FA pre-trade allocation **groups are not supported** here â€” each account\n   and its individual investment amount must be listed explicitly in\n   `accountList`.\n * Because each account is listed individually, this endpoint allows a\n   **different investment amount per account**. `/fa/model/tws-invest-divest`,\n   by contrast, splits a single `amtToInvest` equally across accounts when a\n   `group` or `accountList` is used.\n',
    successDescription: 'Successfully submitted model investment.',
  })
  .input(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Define the model to invest accounts into.'),
      'accountList?': type(
        type({
          'account?': type('string').describe('Account identifier to invest.'),
          'amtToInvest?': type('number').describe(
            'Amount of cash to invest in the model from the account.',
          ),
        }),
      )
        .array()
        .describe('Collection of accounts to invest in a model.'),
    }),
  )
  .output(
    type({
      'reqID?': type('string').describe('Request identifier to uniquely track a request.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelInvestDivestPositions = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/invest-divest-positions',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Summary Of Accounts Invested In The Model',
    description:
      'Request the list of all accounts already invested in the provided model and a summary of their investment.',
    successDescription: 'Successfully retrieve preset details',
  })
  .input(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Define the model to retrieve accounts from.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
    }),
  )
  .output(GetInvestedAccountsSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelList = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/list',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Request All Models',
    description: 'Retrieve summaries for all models under the advisor account.',
    successDescription: 'Successfully retrieve the model list',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    }),
  )
  .output(ModelListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelPositions = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/positions',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Request Model Positions',
    description: 'Request all positions held within the model.',
    successDescription: 'Successfully retrieve position details',
  })
  .input(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Name of your model.'),
      'sortField?': type(
        "'actual' | 'actualRangeMax' | 'actualRangeMin' | 'ccy' | 'conid' | 'dlv' | 'instrumentImbalance' | 'instrument' | 'mismatchType' | 'mv' | 'position' | 'target'",
      ).describe(
        "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
      ),
      'sortDirection?': type("'ASC' | 'DESC'").describe(
        'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
      ),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum number of positions to return.'),
    }),
  )
  .output(ModelPositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelRebalanceToExistingTargets = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/rebalance/to-existing-targets',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Rebalance To Existing Targets',
    description:
      'Rebalance the specified model back to its currently saved target allocations. The response returns a subscription key that is used to poll for the resulting allocation preview via the standard subscription workflow.\n',
    successDescription: 'Successfully submitted rebalance-to-existing-targets request.',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      model: type('string').describe('Name of the model to rebalance.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      ),
    }),
  )
  .output(RebalanceSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelRebalanceToNewTargets = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/rebalance/to-new-targets',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Rebalance To New Targets',
    description:
      'Rebalance the specified model to a brand-new set of target position and cash allocations supplied on the request. The full replacement target set is submitted; the response returns a subscription key for polling the resulting allocation preview.\n',
    successDescription: 'Successfully submitted rebalance-to-new-targets request.',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      model: type('string').describe('Name of the model to rebalance.'),
      positionTargets: type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier for the instrument to target.'),
          'target?': type('number').describe(
            'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
          ),
          'locked?': type('boolean').describe(
            'Whether the target is locked and should not be adjusted by the rebalancer.',
          ),
        }),
      )
        .array()
        .describe('Full replacement list of position targets for the model.'),
      cashTargets: type(
        type({
          'ccy?': type('string').describe('Currency code of the cash target (ISO 4217).'),
          'target?': type('number').describe(
            'Target allocation for the currency, expressed as a fraction of the model.',
          ),
          'locked?': type('boolean').describe(
            'Whether the cash target is locked and should not be adjusted by the rebalancer.',
          ),
        }),
      )
        .array()
        .describe('Full replacement list of currency cash targets for the model.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      ),
    }),
  )
  .output(RebalanceSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelRebalanceToSpecificTargets = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/rebalance/to-specific-targets',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Rebalance To Specific Targets',
    description:
      'Rebalance the specified model by overriding only the supplied position targets, leaving all other model targets unchanged. Unlike `to-new-targets`, this endpoint returns the fully computed allocation preview inline (allocations, allocation totals, transfer plan, and warnings/errors) rather than a subscription key.\n',
    successDescription: 'Successfully retrieved the rebalance allocation preview.',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      model: type('string').describe('Name of the model to rebalance.'),
      positionTargets: type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier for the instrument to target.'),
          'target?': type('number').describe(
            'Target allocation for the instrument, expressed as a fraction of the model.',
          ),
          'locked?': type('boolean').describe(
            'Whether the target is locked and should not be adjusted by the rebalancer.',
          ),
        }),
      )
        .array()
        .describe(
          'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
        ),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    }),
  )
  .output(RebalanceAllocationPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelSave = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/save',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Set Model Allocations',
    description: "Create or Modify a model's target positions.",
    successDescription: 'Successfully saved a model',
  })
  .input(
    type({
      cashTargets: type(
        type({
          'ccy?': type('string').describe('Currency code to hold positions.'),
          'target?': type('number').describe(
            'Percentage of model to distribute to the given currency.',
          ),
        }),
      )
        .array()
        .describe('Array target cash objects'),
      desc: type('string').describe('Personal description of model to read in IBKR GUI elements.'),
      isStatic: type('boolean').describe(
        'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      ),
      model: type('string').describe('Name of your model.'),
      positionTargets: type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier, conid, to designate which security to hold.'),
          'target?': type('number').describe(
            'Percentage of model to distribute to the given currency.',
          ),
        }),
      )
        .array()
        .describe('List containing all contracts to hold in the model.'),
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    }),
  )
  .output(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelSubmitTransfers = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/submit-transfers',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Submit Transfers',
    description:
      "Submit all pending orders to the models. This is similar to the Model page's Submit All Orders selection.",
    successDescription: 'Successfully transmit all orders.',
  })
  .input(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'fpOrderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
        ),
    }),
  )
  .output(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelSummary = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/summary',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Request Model Summary',
    description: 'Request a summary for a single model.',
    successDescription: 'Successfully retrieve model summary.',
  })
  .input(
    type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Name of your model.'),
    }),
  )
  .output(ModelSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFaModelTwsInvestDivest = os
  .route({
    method: 'POST',
    path: '/v1/api/fa/model/tws-invest-divest',
    tags: ['Trading FA Model Portfolios'],
    summary: 'TWS Invest / Divest',
    description:
      'Submit TWS-style invest or divest instructions across **one or more destination models** for a set of accounts. Positive `amtToInvest` values invest cash into the target model; negative values divest. The response returns the resulting allocation plan and cash transfers between the source cash pool and each destination model.\n\nThe set of accounts to invest can be specified in one of three **mutually exclusive** ways:\n * `account` - a single U-account identifier\n   (e.g. `"account": "DU12349"`).\n * `accountList` - an explicit list of U-account identifiers\n   (e.g. `"accountList": ["DU12349", "DU12350", "DU12351"]`).\n * `group` - the name of an FA pre-trade allocation group\n   (e.g. `"group": "Group1"`), or `"All"` to include every account under the\n   advisor. When `accountList` or `group` is used, each `amtToInvest` value is\n   **divided equally** across the resolved accounts.\n\n\nFeature comparison vs. `/fa/model/invest-divest`:\n * `tws-invest-divest` supports models denominated in **multiple currencies**;\n   `invest-divest` supports only single-currency models.\n * `tws-invest-divest` accepts **multiple destination models** per request\n   (via `modelList`); `invest-divest` targets a single model per request.\n * `invest-divest` allows a **different investment amount per account**\n   because each account is listed individually with its own `amtToInvest`.\n   FA pre-trade allocation groups are not supported by `invest-divest`.\n * When `tws-invest-divest` uses `group` or `accountList`, the single\n   `amtToInvest` is split **equally** across all resolved accounts.\n',
    successDescription: 'Successfully computed the invest/divest allocation plan.',
  })
  .input(
    type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'account?': type('string').describe(
        'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
      ),
      'accountList?': type('string[]').describe(
        'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
      ),
      'group?': type('string').describe(
        'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
      ),
      modelList: type(
        type({
          'investCurrency?': type('string').describe(
            'Currency (ISO 4217) of the invest/divest amount.',
          ),
          'amtToInvest?': type('number').describe(
            'Amount of cash to invest into the model. Use a negative value to divest.',
          ),
          'model?': type('string').describe('Destination model for the invest/divest instruction.'),
        }),
      )
        .array()
        .describe('List of invest/divest instructions, one per model destination.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    }),
  )
  .output(TwsInvestDivestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFyiDeliveryoptionsDevice = os
  .route({
    method: 'POST',
    path: '/v1/api/fyi/deliveryoptions/device',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Toggle Delivery To A Device',
    description: 'Choose whether a particular device is enabled or disabled.',
    successDescription: 'Successfully retrieve preset details',
  })
  .input(FyiEnableDeviceOptionSchema)
  .output(FyiVTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiFyiSettingsTypecode = os
  .route({
    method: 'POST',
    path: '/v1/api/fyi/settings/{typecode}',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Modify FYI Notifications',
    description: 'Enable or disable group of notifications by the specific typecode.',
    successDescription: 'Successfully retrieve preset details',
  })
  .input(
    type({
      typecode: TypecodesSchema,
      'enabled?': type('boolean').describe('the notification should be enabled or disabled.'),
    }),
  )
  .output(FyiVTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccount = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account',
    tags: ['Trading Accounts'],
    summary: 'Switch Selected Account',
    description:
      'Switch the active account for how you request data. Only available for financial advisors and multi-account structures.\n',
    successDescription: 'Validates the account swapped to.',
  })
  .input(
    type({
      'acctId?': type('string').describe(
        'Identifier for the unique account to retrieve information from.',
      ),
    }),
  )
  .output(SetAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAllocationGroup = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/allocation/group',
    tags: ['Trading FA Allocation Management'],
    summary: 'List All Allocation Groups',
    description:
      "Retrieves a list of all of the advisor's allocation groups. This describes the name of the allocation group, number of subaccounts within the group, and the method in use for the group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n",
    successDescription:
      'Returns the "data" array, which contains all allocation groups under the advisor account.',
  })
  .output(AllocationGroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAllocationGroup = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/allocation/group',
    tags: ['Trading FA Allocation Management'],
    summary: 'Add Allocation Group',
    description:
      'Add a new allocation group. This group can be used to trade in place of the {accountId} for the /v1/api/iserver/account/{accountId}/orders endpoint.',
    successDescription: 'Returns a confirmation that the modification was successful.',
  })
  .input(
    type({
      name: type('string').describe(
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
      ),
      accounts: type(
        type({
          name: type('string').describe('The accountId of a given sub-account.'),
          'amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total distribution value for each sub-account for user-defined allocation methods.',
            ),
        }),
      )
        .array()
        .describe(
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
        ),
      default_method: AllocationMethodSchema,
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ApiIserverAccountAllocationGroup = os
  .route({
    method: 'PUT',
    path: '/v1/api/iserver/account/allocation/group',
    tags: ['Trading FA Allocation Management'],
    summary: 'Modify Allocation Group',
    description: 'Modify an existing allocation group.',
    successDescription: 'Returns a confirmation that the modification was successful.',
  })
  .input(
    type({
      name: type('string').describe(
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
      ),
      'prev_name?': type('string').describe(
        'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
      ),
      accounts: type(
        type({
          name: type('string').describe('The accountId of a given sub-account.'),
          'amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total distribution value for each sub-account for user-defined allocation methods.',
            ),
        }),
      )
        .array()
        .describe(
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
        ),
      default_method: AllocationMethodSchema,
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAllocationGroupDelete = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/allocation/group/delete',
    tags: ['Trading FA Allocation Management'],
    summary: 'Delete An Allocation Group',
    description:
      'Deletes a previously created allocation group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
    successDescription: 'Returns a confirmation that the modification was successful.',
  })
  .input(type({ name: type('string').describe('Name of an existing allocation group.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAllocationGroupSingle = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/allocation/group/single',
    tags: ['Trading FA Allocation Management'],
    summary: 'Retrieve Single Allocation Group',
    description:
      'Retrieves the configuration of a single account group.  This describes the name of the allocation group, the specific accounts contained in the group, and the allocation method in use along with any relevant quantities. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
    successDescription: 'Returns details of the allocation group.',
  })
  .input(type({ name: type('string').describe('Name of an existing allocation group.') }))
  .output(AllocationGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAllocationPresets = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/allocation/presets',
    tags: ['Trading FA Allocation Management'],
    summary: 'Retrieve Allocation Presets',
    description:
      'Retrieve the preset behavior for allocation groups for specific events. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
    successDescription: 'Successfully retrieve preset details',
  })
  .output(PresetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAllocationPresets = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/allocation/presets',
    tags: ['Trading FA Allocation Management'],
    summary: 'Set Allocation Preset',
    description: 'Set the preset behavior for new allocation groups for specific events.',
    successDescription: 'Successfully retrieve preset details',
  })
  .input(PresetsSchema)
  .output(
    type({
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAccountIdAlert = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/{accountId}/alert',
    tags: ['Trading Alerts'],
    summary: 'Create Or Modify Alert',
    description: 'Endpoint used to create a new alert, or modify an existing alert.',
    successDescription:
      'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
  })
  .input(
    type({
      accountId: type('string'),
      'orderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('optional; used in case of modification and represent Alert Id'),
      alertName: type('string').describe('Alert name.'),
      alertMessage: type('string').describe('Alert message which will be sent'),
      alertRepeatable: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe(
          "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
        ),
      'email?': type('string').describe('Email address you want to send email alerts to'),
      'expireTime?': type('string').describe(
        'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
      ),
      'iTWSOrdersOnly?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('allow (0) or disallow (1) alerts to trigger alerts through the mobile app'),
      outsideRth: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe(
          'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
        ),
      'sendMessage?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('allow (1) or disallow (0) alerts to trigger email messages'),
      'showPopup?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('allow (1) or disallow (0) alerts to trigger TWS Pop-up messages'),
      tif: type("'GTC' | 'GTD'").describe('Time in Force duration of alert.'),
      conditions: type(
        type({
          conidex: type('string').describe(
            'Concatenation of conid and exchange. Formatted as "conid@exchange"',
          ),
          logicBind: type("'a' | 'o' | 'n'").describe(
            'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
          ),
          operator: type("'>=' | '<=' | '>' | '<' | '=='").describe(
            'Indicates whether the trigger should be above or below the given value.',
          ),
          'timeZone?': type('string').describe('Only needed for some MTA alert condition.'),
          triggerMethod: type('string').describe('Pass the string representation of zero, "0"'),
          type: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .to('1n | 3n | 4n | 5n | 6n | 7n | 8n | 9n')
            .describe(
              'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
            ),
          value: type('string').describe('Trigger value based on Type.'),
        }),
      )
        .array()
        .describe('Container for all conditions applied for an alert to trigger.'),
    }),
  )
  .output(AlertCreationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAccountIdAlertActivate = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/{accountId}/alert/activate',
    tags: ['Trading Alerts'],
    summary: 'Activate Or Deactivate An Alert',
    description:
      'Activate or Deactivate existing alerts created for this account. This does not delete alerts, but disables notifications until reactivated.',
    successDescription: 'An object containing details about the activated/deactivated alert.',
  })
  .input(
    type({
      accountId: type('string'),
      alertId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The alert Identifier'),
      alertActive: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('1n | 0n')
        .describe('Set whether or not the alert should be active (1) or inactive (0).'),
    }),
  )
  .output(AlertActivationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAccountIdOrderOrderId = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/{accountId}/order/{orderId}',
    tags: ['Trading Orders'],
    summary: 'Modify Open Order',
    description: 'Modify an existing, unfilled order.',
    successDescription: 'Status of submission',
  })
  .input(
    type({
      accountId: type('string'),
      orderId: type('string'),
      'acctId?': type('string').describe('Receiving account of the order ticket.'),
      conid: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('IB contract ID of the instrument.'),
      'conidex?': type('string').describe(
        'Contract ID and routing destination together in format 123456@EXCHANGE.',
      ),
      'secType?': type('string').describe('IB asset class identifier.'),
      'cOID?': type('string').describe(
        'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
      ),
      'parentId?': type('string').describe(
        'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
      ),
      'listingExchange?': type('string').describe('The listing exchange of the instrument.'),
      'isSingleGroup?': type('boolean').describe(
        'Indicates that all orders in the containing array are to be treated as an OCA group.',
      ),
      'outsideRTH?': type('boolean').describe(
        'Instructs IB to permit the order to execute outside of regular trading hours.',
      ),
      'allOrNone?': type('boolean').describe(
        'Instructs IB to execute the order  entirely or not execute at all.',
      ),
      'auxPrice?': type('number').describe(
        'Additional price value used in certain order types, such as stop orders.',
      ),
      'ticker?': type('string').describe('Ticker symbol of the instrument.'),
      'trailingAmt?': type('number').describe('Offset used with Trailing orders.'),
      'trailingType?': type("'amt' | '%'").describe(
        'Specifies the type of trailing used with a Trailing order.',
      ),
      'referrer?': type('string').describe('IB internal identifier for order entry UI element.'),
      'cashQty?': type('number').describe('Quantity of currency used with cash quantity orders.'),
      'useAdaptive?': type('boolean').describe('Instructs IB to apply the Price Management Algo.'),
      'isCcyConv?': type('boolean').describe(
        'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
      ),
      orderType: type('string').describe('IB order type identifier.'),
      'price?': type('number').describe('Price of the order ticket, where applicable.'),
      side: type("'BUY' | 'SELL'").describe('Side of the order ticket.'),
      tif: type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
        'Time in force of the order ticket.',
      ),
      quantity: type('number').describe('Quantity of the order ticket in units of the instrument.'),
      'strategy?': type('string').describe('The name of an execution algorithm.'),
      'strategyParameters?': type({
        'PLACEHOLDER?': type('string').describe(
          'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
        ),
      }).describe('Parameters governing the selected algorithm, if applicable.'),
      'extOperator?': type('string').describe('ExtOperator is used to identify external operator'),
      'manualIndicator?': type('boolean').describe(
        'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
      ),
      'taxOptimizerId?': type('string').describe(
        'Identifies set of tax lots selected, for gains and losses management.',
      ),
      'jsonPayload?': type({
        'allocation_profile?': type({
          'alloc_type?': type("'SHARE' | 'CASH'").describe(
            'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
          ),
          'allocations?': type(
            type({
              'account?': type('string').describe('Account to allocate trades to.'),
              'amount?': type('number').describe(
                'Allocation to the given account based on the alloc_type.',
              ),
            }),
          )
            .array()
            .describe('List of accounts to allocate a trade and the affiliated quantity.'),
        }).describe(
          'The assigned contents for how the order should be allocated amongst subaccount(s).',
        ),
      }),
    }),
  )
  .output(
    type(
      type(type(OrderSubmitSuccessSchema).or(OrderSubmitErrorSchema)).or(OrderReplyMessageSchema),
    ).or(AdvancedOrderRejectSchema),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ApiIserverAccountAccountIdOrderOrderId = os
  .route({
    method: 'DELETE',
    path: '/v1/api/iserver/account/{accountId}/order/{orderId}',
    tags: ['Trading Orders'],
    summary: 'Cancel An Open Order',
    description: 'Cancel an existing, unfilled order.',
    successDescription: 'Status of submission',
  })
  .input(
    type({
      accountId: type('string'),
      orderId: type('string'),
      'extOperator?': type('string'),
      'manualIndicator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'manualCancelTime?': type('string'),
    }),
  )
  .output(type(OrderCancelSuccessSchema).or(OrderSubmitErrorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAccountIdOrders = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/{accountId}/orders',
    tags: ['Trading Orders'],
    summary: 'Submit New Order',
    description: 'Submit a new order(s) ticket, bracket, or OCA group.',
    successDescription:
      'Order submission response (success, error, reply is required or order reject)',
  })
  .input(
    type({
      accountId: type('string'),
      'orders?': type(SingleOrderSubmissionRequestSchema)
        .array()
        .describe(
          'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
        ),
    }),
  )
  .output(
    type(
      type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(OrderSubmitErrorSchema),
    ).or(AdvancedOrderRejectSchema),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountAccountIdOrdersWhatif = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/{accountId}/orders/whatif',
    tags: ['Trading Orders'],
    summary: 'New Order Preview',
    description:
      'Preview the projected effects of an order ticket or bracket of orders, including cost and changes to margin and account equity.',
    successDescription: 'Order Preview',
  })
  .input(
    type({
      accountId: type('string'),
      'orders?': type(SingleOrderSubmissionRequestSchema)
        .array()
        .describe(
          'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
        ),
    }),
  )
  .output(OrderPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAccountModelCodeOrders = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/account/{modelCode}/orders',
    tags: ['Trading FA Model Portfolios'],
    summary: 'Submit New Model Portfolio Order',
    description:
      'Create Model Portfolio invest or rebalancing order. Submits one or more order instructions against the Model Portfolio identified by `modelCode` in the URL path. Each order entry follows the standard IBKR order submission contract used by `/iserver/account/{accountId}/orders`, with `acctId` set to the target sub-account and orders routed under the model.\n\nThis endpoint returns either a list of successfully submitted order confirmations or a list of reply objects that require follow-up confirmation via `/iserver/reply/{replyId}` before the orders are transmitted.\n',
    successDescription:
      'Successfully submitted the model portfolio order(s). The response is either a list of order confirmations, or a list of reply objects requiring follow-up confirmation via `/iserver/reply/{replyId}`.\n',
  })
  .input(
    type({
      modelCode: type('string'),
      orders: type(
        type({
          'acctId?': type('string').describe(
            'Sub-account identifier the order applies to under the model.',
          ),
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier for the instrument to trade.'),
          'conidex?': type('string').describe(
            'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
          ),
          'secType?': type('string').describe('Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).'),
          'cOID?': type('string').describe(
            'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
          ),
          'parentId?': type('string').describe(
            '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
          ),
          'orderType?': type(
            "'MKT' | 'LMT' | 'STP' | 'STOP_LIMIT' | 'MIDPRICE' | 'TRAIL' | 'TRAILLMT'",
          ).describe('Order type.'),
          'listingExchange?': type('string').describe(
            'Preferred listing exchange for the instrument.',
          ),
          'isSingleGroup?': type('boolean').describe(
            'True to submit the order set as a single OCA group.',
          ),
          'outsideRTH?': type('boolean').describe(
            'True to allow the order to execute outside regular trading hours.',
          ),
          'price?': type('number').describe(
            'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
          ),
          'auxPrice?': type('number').describe(
            'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
          ),
          'side?': type("'BUY' | 'SELL'").describe('Order side.'),
          'ticker?': type('string').describe('Instrument ticker symbol.'),
          'tif?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
            'Time in force for the order.',
          ),
          'trailingAmt?': type('number').describe(
            'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
          ),
          'trailingType?': type("'amt' | '%'").describe('Trailing amount type.'),
          'referrer?': type('string').describe(
            'Optional referrer identifier used for internal tracking.',
          ),
          'quantity?': type('number').describe(
            'Share quantity to trade. Mutually exclusive with `cashQty`.',
          ),
          'cashQty?': type('number').describe(
            'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
          ),
          'fxQty?': type('number').describe('FX quantity for currency conversion orders.'),
          'useAdaptive?': type('boolean').describe(
            'True to route the order using the IB Adaptive algorithm.',
          ),
          'isCcyConv?': type('boolean').describe(
            'True if the order is a currency conversion order.',
          ),
          'allocationMethod?': type('string').describe(
            "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
          ),
          'strategy?': type('string').describe('Optional algorithmic execution strategy name.'),
          'strategyParameters?': type({}).describe(
            'Parameters passed to the selected algorithmic strategy.',
          ),
        }),
      )
        .array()
        .describe('Collection of order instructions to submit against the model portfolio.'),
    }),
  )
  .output(
    type(
      type({
        'order_id?': type('string').describe('Identifier of the submitted model portfolio order.'),
        'order_status?': type('string').describe(
          'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
        ),
        'encrypt_message?': type('string').describe(
          'Internal encrypted acknowledgement of the submission.',
        ),
        'id?': type('string').describe(
          'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
        ),
        'message?': type('string[]').describe(
          'Confirmation prompts that must be acknowledged before the order is transmitted.',
        ),
        'isSuspended?': type('boolean').describe(
          'True if the order is suspended pending reply confirmation.',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAuthSsodhInit = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/auth/ssodh/init',
    tags: ['Trading Session'],
    summary: 'Initialize Brokerage Session',
    description:
      'After retrieving the access token and subsequent Live Session Token, customers can initialize their brokerage session with the ssodh/init endpoint.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(BrokerageSessionInitRequestSchema)
  .output(BrokerageSessionStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverAuthStatus = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/auth/status',
    tags: ['Trading Session'],
    summary: 'Brokerage Session Status',
    description:
      'Current Authentication status to the Brokerage system. Market Data and Trading is not possible if not authenticated.',
    successDescription: 'Detailed status of the Brokerage session',
  })
  .output(BrokerageSessionStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverContractRules = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/contract/rules',
    tags: ['Trading Contracts'],
    summary: 'Search Contract Rules',
    description: 'Returns trading related rules for a specific contract and side.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      conid: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contract identifier for the interested contract.'),
      'isBuy?': type('boolean').describe(
        'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
      ),
      'modifyOrder?': type('boolean').describe(
        'Used to find trading rules related to an existing order.',
      ),
      'orderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Specify the order identifier used for tracking a given order.'),
    }),
  )
  .output(ContractRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverDynaccount = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/dynaccount',
    tags: ['Trading Accounts'],
    summary: 'Set Active Dynamic Account',
    description: 'Set the active dynamic account.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      acctId: type('string').describe('The account ID that should be set for future requests.'),
    }),
  )
  .output(SetAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverMarketdataUnsubscribe = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/marketdata/unsubscribe',
    tags: ['Trading Market Data'],
    summary: 'Close A Backend Data Stream',
    description:
      'Instruct IServer to close its backend stream for the instrument when real-time snapshots are no longer needed.',
    successDescription: 'Acknowledges a successful request',
  })
  .input(
    type({
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
        ),
    }),
  )
  .output(
    type({
      'success?': type('boolean').describe("The sole key 'success' will have boolean value true."),
    }).describe('Acknowledges a successful request.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverNotification = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/notification',
    tags: ['Trading Orders'],
    summary: 'Dismiss Server Prompt',
    description: 'Respond to a server prompt received via ntf websocket message.',
    successDescription: 'Status of submitted prompt',
  })
  .input(
    type({
      'orderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
      'reqId?': type('string').describe(
        'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
      ),
      'text?': type('string').describe(
        'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
      ),
    }),
  )
  .output(type('string').describe('Confirms successful reply to the server prompt.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverQuestionsSuppress = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/questions/suppress',
    tags: ['Trading Orders'],
    summary: 'Suppress Order Reply Messages',
    description:
      'Suppress the specified order reply messages for the duration of the brokerage session.',
    successDescription: "Request's status",
  })
  .input(
    type({
      'messageIds?': type(
        type
          .enumerated(
            'o163',
            'o354',
            'o382',
            'o383',
            'o403',
            'o451',
            'o2136',
            'o2137',
            'o2165',
            'o10082',
            'o10138',
            'o10151',
            'o10152',
            'o10153',
            'o10164',
            'o10223',
            'o10288',
            'o10331',
            'o10332',
            'o10333',
            'o10334',
            'o10335',
            'o10336',
            'p6',
            'p12',
          )
          .describe(
            'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
          ),
      )
        .array()
        .describe('Array of order reply messageId identifier strings to be suppressed.'),
    }),
  )
  .output(
    type({
      'status?': type('string').describe(
        'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
      ),
    }).describe('Confirms successful reply to the server prompt.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverQuestionsSuppressReset = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/questions/suppress/reset',
    tags: ['Trading Orders'],
    summary: 'Reset Order Reply Message Suppression',
    description:
      'Removes suppression of all order reply messages that were previously suppressed in the current brokerage session.',
    successDescription: "Request's status",
  })
  .output(
    type({
      'status?': type('string').describe(
        'Confirms the successful removal of suppression. Always returns "Submitted".',
      ),
    }).describe('Confirms successful removal of suppression.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverReplyReplyId = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/reply/{replyId}',
    tags: ['Trading Orders'],
    summary: 'Confirm Order Reply Message',
    description: 'Confirm an order reply message and continue with submission of order ticket.',
    successDescription: 'Status of reply',
  })
  .input(
    type({
      replyId: type('string'),
      'confirmed?': type('boolean').describe(
        'Value of true answers the question in the affirmative and proceeds with order submission.',
      ),
    }),
  )
  .output(
    type(
      type(
        type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(OrderSubmitErrorSchema),
      ).or(OrderReplyNotFoundSchema),
    ).or(AdvancedOrderRejectSchema),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverScannerRun = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/scanner/run',
    tags: ['Trading Scanner'],
    summary: 'Run An IServer Market Scanner',
    description:
      'Searches for contracts according to the filters specified in /iserver/scanner/params endpoint.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(IserverScannerRunRequestSchema)
  .output(IserverScannerRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverSecdefSearch = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/secdef/search',
    tags: ['Trading Contracts'],
    summary: 'Search Instruments By Symbol',
    description:
      'Returns a list of contracts based on the search symbol provided as a query param.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      'symbol?': type('string').describe(
        'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
      ),
      'secType?': type("'STK' | 'IND' | 'BOND'"),
      'name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
      'more?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fund?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('fund search'),
      'fundFamilyConidEx?': type('string'),
      'pattern?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('pattern search'),
      'referrer?': type('string'),
    }),
  )
  .output(SecdefSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverSecdefSearch = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/secdef/search',
    tags: ['Trading Contracts'],
    summary: 'Search Instruments By Symbol',
    description:
      'Returns a list of contracts based on the search symbol provided as a query param.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      symbol: type('string').describe(
        'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
      ),
      'secType?': type("'STK' | 'IND' | 'BOND'").describe(
        'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
      ),
      'name?': type('boolean').describe(
        "Denotes if the symbol value is the ticker symbol or part of the company's name.",
      ),
      'more?': 'boolean',
      'fund?': type('boolean').describe('fund search'),
      'fundFamilyConidEx?': 'string',
      'pattern?': type('boolean').describe('pattern search'),
      'referrer?': 'string',
    }),
  )
  .output(SecdefSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverWatchlist = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/watchlist',
    tags: ['Trading Watchlists'],
    summary: 'Return A Single Saved Watchlist',
    description: "Retrieve details of a single watchlist stored in the username's settings.",
    successDescription: 'Successful deletion of specified watchlist.',
  })
  .input(type({ id: type('string') }))
  .output(SingleWatchlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiIserverWatchlist = os
  .route({
    method: 'POST',
    path: '/v1/api/iserver/watchlist',
    tags: ['Trading Watchlists'],
    summary: 'Create A Watchlist',
    description: 'Create a named watchlist by submitting a set of conids.',
    successDescription: 'Watchlist creation successful.',
  })
  .input(
    type({
      id: type('string').describe(
        'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
      ),
      name: type('string').describe(
        'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
      ),
      rows: type(type({ 'C?': type('string').describe('Conid as string.') }))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Array of JSON objects corresponding to watchlist rows, one per instruments.'),
    }),
  )
  .output(
    type({
      'id?': type('string').describe('The submitted watchlist ID.'),
      'hash?': type('string').describe("IB's internal hash of the submitted watchlist."),
      'name?': type('string').describe('The submitted human-readable watchlist name.'),
      'readOnly?': type('boolean').describe(
        'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
      ),
      'instruments?': type('unknown[]')
        .and(type('unknown[] <= 0'))
        .describe(
          'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ApiIserverWatchlist = os
  .route({
    method: 'DELETE',
    path: '/v1/api/iserver/watchlist',
    tags: ['Trading Watchlists'],
    summary: 'Delete A Saved Watchlist',
    description: "Delete a specified watchlist from the username's settings.",
    successDescription: 'Successful deletion of specified watchlist.',
  })
  .input(type({ id: type('string') }))
  .output(WatchlistDeleteSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiLogout = os
  .route({
    method: 'POST',
    path: '/v1/api/logout',
    tags: ['Trading Session'],
    summary: 'Terminate Web API Session',
    description:
      'Logs the user out of the gateway session. Any further activity requires re-authentication. Discard client-side cookies upon logout.\n',
    successDescription: 'An array of objects detailing contract information.',
  })
  .output(
    type({
      'status?': type('boolean').describe(
        'Confirms that the logout action was performed successfully.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/v1/api/oauth/access_token',
    tags: ['Trading OAuth 1.0a'],
    summary: 'Generate An Access Token',
    description:
      'Request an access token for the IB username that has granted authorization to the consumer.',
    successDescription: 'Success response with permanent OAuth access token',
  })
  .output(
    type({
      'is_true?': type('boolean').describe(
        'Indicates whether the authorizing username is paper or not.',
      ),
      'oauth_token?': type('string').describe(
        'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
      ),
      'oauth_token_secret?': type('string').describe(
        'OAuth token secret value. Base64-encoded string.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiOauthLiveSessionToken = os
  .route({
    method: 'POST',
    path: '/v1/api/oauth/live_session_token',
    tags: ['Trading OAuth 1.0a'],
    summary: 'Generate A Live Session Token',
    description: 'Generate a Live Session Token shared secret and gain access to Web API.',
    successDescription: 'Success response with Diffie-Hellman challenge and Signature value',
  })
  .output(
    type({
      'diffie_hellman_challenge?': type('string').describe(
        'Diffie-Hellman challenge value used to compute live session token locally by client.',
      ),
      'live_session_token_signature?': type('string').describe(
        'Signature value used to validate successful client-side computation of live session token.',
      ),
      'live_session_token_expiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiOauthRequestToken = os
  .route({
    method: 'POST',
    path: '/v1/api/oauth/request_token',
    tags: ['Trading OAuth 1.0a'],
    summary: 'Obtain A Request Token',
    description:
      'Request a temporary token as a third party to begin the OAuth 1.0a authorization workflow.',
    successDescription: 'Success response with temporary OAuth access token',
  })
  .output(
    type({
      'oauth_token?': type('string').describe(
        'Temporary OAuth access token. 20 character hex value.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiPaAllocation = os
  .route({
    method: 'POST',
    path: '/v1/api/pa/allocation',
    tags: ['Trading Portfolio Analyst'],
    summary: 'Portfolio Allocation',
    description:
      'Returns consolidated portfolio allocation by Financial Instrument, Asset Class, Sector, Region, or Country for a given set of accounts. Result is aggregated for the included accounts. Current day data is supported only if all included accounts have the same base currency as specified in the currency parameter.\n',
    successDescription: 'Returns the allocation breakdown for the specified accounts.',
  })
  .input(
    type({
      acctIds: type(
        type('string').describe('Include each account ID as a string to receive data for.'),
      ).array(),
      type: type(
        "'FINANCIAL_INSTRUMENT' | 'ASSET_CLASS' | 'SECTOR' | 'REGION' | 'COUNTRY' | 'ALL'",
      ).describe(
        'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
      ),
      'currency?': type('string').describe(
        'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
      ),
      'date?': type('string').describe(
        'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
      ),
      'model?': type('string').describe(
        'Optional. Model portfolio name to use for the allocation calculation.',
      ),
    }),
  )
  .output(AllocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiPaAllperiods = os
  .route({
    method: 'POST',
    path: '/v1/api/pa/allperiods',
    tags: ['Trading Portfolio Analyst'],
    summary: 'Account Performance (All Time Periods)',
    description:
      'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      'param?': type('string').describe(
        'only one account. If defined, accounts passed in request body ignored',
      ),
      'acctIds?': type('string[]').describe(
        'An array of strings containing each account identifier to retrieve performance details for.',
      ),
    }),
  )
  .output(DetailedContractInformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiPaPerformance = os
  .route({
    method: 'POST',
    path: '/v1/api/pa/performance',
    tags: ['Trading Portfolio Analyst'],
    summary: 'Account Performance',
    description:
      'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      'acctIds?': type('unknown[]').describe(
        'An array of strings containing each account identifier to retrieve performance details for.',
      ),
      'period?': type("'1D' | '7D' | 'MTD' | '1M' | '3M' | '6M' | '12M' | 'YTD'").describe(
        'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
      ),
    }),
  )
  .output(PerformanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiPaTransactions = os
  .route({
    method: 'POST',
    path: '/v1/api/pa/transactions',
    tags: ['Trading Portfolio Analyst'],
    summary: 'Transaction History',
    description:
      'Transaction history for a given number of conids and accounts. Types of transactions include dividend payments, buy and sell transactions, transfers.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      'acctIds?': type(
        type('string').describe('Include each account ID as a string to receive data for.'),
      ).array(),
      'conids?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
          ),
      ).array(),
      'currency?': type('string').describe('Define the currency to display price amounts with.'),
      'days?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Specify the number of days to receive transaction data for.'),
    }),
  )
  .output(TransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiPortfolioAccountIdPositionsInvalidate = os
  .route({
    method: 'POST',
    path: '/v1/api/portfolio/{accountId}/positions/invalidate',
    tags: ['Trading Portfolio'],
    summary: 'Refresh Position Cache',
    description:
      'Instructs IB to discard cached portfolio positions for a given account, so that the next request for positions delivers freshly obtained data.',
    successDescription: 'status of invalidation',
  })
  .input(
    type({
      accountId: type('string').describe(
        'Account ID whose cached portfolio positions will be discarded.',
      ),
    }),
  )
  .output(
    type({
      'message?': type('string').describe(
        'Indicates success or failure of request to discard cached positions.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiTickle = os
  .route({
    method: 'POST',
    path: '/v1/api/tickle',
    tags: ['Trading Session'],
    summary: 'Brokerage Keep-Alive Ping',
    description:
      'If the gateway has not received any requests for several minutes an open session will automatically timeout. The tickle endpoint pings the server to prevent the session from ending. It is expected to call this endpoint approximately every 60 seconds to maintain the connection to the brokerage session.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .output(TickleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiAceswsAccountIdSignaturesAndOwners = os
  .route({
    method: 'GET',
    path: '/v1/api/acesws/{accountId}/signatures-and-owners',
    tags: ['Trading Accounts'],
    summary: 'List Account Signatures And Owners',
    description:
      'Receive a list of all applicant names on the account and for which account and entity is represented.',
    successDescription:
      'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
  })
  .input(
    type({
      accountId: type('string').describe('The account identifier to receive information for'),
    }),
  )
  .output(SignatureAndOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiContractTradingSchedule = os
  .route({
    method: 'GET',
    path: '/v1/api/contract/trading-schedule',
    tags: ['Trading Contracts'],
    summary: 'Trading Schedule (NEW)',
    description:
      'Returns the trading schedule for the 6 total days surrounding the current trading day. Non-Trading days, such as holidays, will not be returned.',
    successDescription:
      'Returns the liquid and extended trading hours of the coming and prior trading days.',
  })
  .input(
    type({
      conid: type('string').describe(
        'Provide the contract identifier to retrieve the trading schedule for.',
      ),
      'exchange?': type('string').describe(
        'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
      ),
    }),
  )
  .output(ScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiForecastCategoryTree = os
  .route({
    method: 'GET',
    path: '/v1/api/forecast/category/tree',
    tags: ['Trading Event Contracts'],
    summary: 'Event Contract Categories',
    description: 'Returns the category names, parent ids, and markets for Event Contracts.',
    successDescription:
      'Returns a list of category identifiers and name to be used for more granular contract discovery.',
  })
  .output(CategoryTreeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiForecastContractDetails = os
  .route({
    method: 'GET',
    path: '/v1/api/forecast/contract/details',
    tags: ['Trading Event Contracts'],
    summary: 'Event Contract Details',
    description: 'Provides instrument details for the specific forecast contract.',
    successDescription:
      'Returns the expanded list of the event contract containing both Yes and No side identifier information.',
  })
  .input(
    type({
      conid: type('string').describe(
        'Provide the contract identifier to retrieve the information for.',
      ),
    }),
  )
  .output(ForecastDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiForecastContractMarket = os
  .route({
    method: 'GET',
    path: '/v1/api/forecast/contract/market',
    tags: ['Trading Event Contracts'],
    summary: 'Provides All Contracts For Given Underlying Market.',
    description:
      'Returns all high level contract details affiliated with the underlying market conid provided.',
    successDescription:
      'Returns the liquid and extended trading hours of the coming and prior trading days.',
  })
  .input(
    type({
      underlyingConid: type('string').describe('Underlying event index contract identifier.'),
      'exchange?': type('string').describe('Exchange to filter contract by.'),
    }),
  )
  .output(ForecastMarketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiForecastContractRules = os
  .route({
    method: 'GET',
    path: '/v1/api/forecast/contract/rules',
    tags: ['Trading Event Contracts'],
    summary: 'Event Contract Rules',
    description: 'Provides trading rules for specific event contracts.',
    successDescription: 'Returns the corresponding contracts rules.',
  })
  .input(
    type({
      conid: type('string').describe('Provide the contract identifier to retrieve rules for.'),
    }),
  )
  .output(ForecastRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiForecastContractSchedules = os
  .route({
    method: 'GET',
    path: '/v1/api/forecast/contract/schedules',
    tags: ['Trading Event Contracts'],
    summary: 'Event Contract Schedules',
    description: 'Provides forecast trading schedules.',
    successDescription:
      'Returns the liquid and extended trading hours of the coming and prior trading days.',
  })
  .input(
    type({
      conid: type('string').describe(
        'Provide the contract identifier to retrieve the trading schedule for.',
      ),
    }),
  )
  .output(ForecastSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiFyiDeliveryoptions = os
  .route({
    method: 'GET',
    path: '/v1/api/fyi/deliveryoptions',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Get Delivery Options',
    description: 'Options for sending fyis to email and other devices.',
    successDescription: 'Successfully retrieve preset details',
  })
  .output(DeliveryOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiFyiDisclaimerTypecode = os
  .route({
    method: 'GET',
    path: '/v1/api/fyi/disclaimer/{typecode}',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Get Disclaimers By FYI Type',
    description: 'Receive additional disclaimers based on the specified typecode.',
    successDescription: 'Successfully disclaimer details',
  })
  .input(type({ typecode: TypecodesSchema }))
  .output(DisclaimerInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ApiFyiDisclaimerTypecode = os
  .route({
    method: 'PUT',
    path: '/v1/api/fyi/disclaimer/{typecode}',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Mark FYI Disclaimer Read',
    description: 'Mark a specific disclaimer message as read.',
    successDescription: 'Successfully marked as read',
  })
  .input(type({ typecode: TypecodesSchema }))
  .output(FyiVTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiFyiNotifications = os
  .route({
    method: 'GET',
    path: '/v1/api/fyi/notifications',
    tags: ['Trading FYIs and Notifications'],
    summary: 'List All Notifications',
    description: 'Get a list of available notifications.',
    successDescription: 'Successfully enabled or disabled your email notifications.',
  })
  .input(
    type({
      max: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
        ),
      'include?': type('unknown').describe(
        'Include only the specified typecode notifications in the request.',
      ),
      'exclude?': type('unknown').describe(
        'Include all subscribed notifications except the typecodes passed here.',
      ),
      'id?': type('unknown').describe(
        'if more required, notifcationId of last notification should be used to define next batch border',
      ),
    }),
  )
  .output(NotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiFyiSettings = os
  .route({
    method: 'GET',
    path: '/v1/api/fyi/settings',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Get Notification Settings',
    description: 'Return the current choices of subscriptions for notifications.',
    successDescription: 'Indicates data is being returned successfully.',
  })
  .output(FyiSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiFyiUnreadnumber = os
  .route({
    method: 'GET',
    path: '/v1/api/fyi/unreadnumber',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Get Number Of Unread Notifications',
    description: 'Returns the total number of unread notifications',
    successDescription: 'Indicates data is being returned successfully.',
  })
  .output(
    type({
      'BN?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the number of unread notifications.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAlertAlertId = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/alert/{alertId}',
    tags: ['Trading Alerts'],
    summary: 'Details Of A Specific Alert',
    description: 'Request details of a specific alert by providing the assigned alertId Id.',
    successDescription: 'An object containing all unique details of the specified alert.',
  })
  .input(
    type({
      alertId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('alert identifier, internally referenced as order id'),
      type: type("'Q'").describe('queryType'),
    }),
  )
  .output(AlertDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAllocationAccounts = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/allocation/accounts',
    tags: ['Trading FA Allocation Management'],
    summary: 'List Allocatable Subaccounts',
    description:
      'Retrieves a list of all sub-accounts and returns their net liquidity and available equity for advisors to make decisions on what accounts should be allocated and how. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
    successDescription: 'Indicates data is being returned successfully.',
  })
  .output(SubAccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAllocationModels = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/allocation/models',
    tags: ['Trading FA Model Portfolios'],
    summary: 'List Allocation Models',
    description:
      "Retrieve the list of allocation model portfolios available under the authenticated Financial Advisor account. Each response entry is keyed by the model name and its value is a delimited string containing the master account identifier, model name, and internal model designator/flag tokens separated by the `\\x1d` (ASCII group separator) character.\n\n**IMPORTANT:** Ensure this endpoint is queried **first**, prior to accessing any other Model Portfolio resources in the Web API. The model list returned here primes the session's model context and is required before subsequent Model Portfolio endpoints (model summary, positions, invest/divest, rebalance, order submission, etc.) will return correct results.\n",
    successDescription: 'Successfully retrieve the list of allocation models.',
  })
  .output(
    type({
      '[string]': type('string').describe(
        'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
      ),
    }).describe(
      'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountMta = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/mta',
    tags: ['Trading Alerts'],
    summary: 'Details Of A Mobile Trading Alert',
    description:
      "Retrieve information about your MTA alert. Each login user only has one mobile trading assistant (MTA) alert with it's own unique tool id that cannot be changed. MTA alerts can not be created or deleted, only modified. When modified a new order Id is generated.\n",
    successDescription: 'The alert description for the unique MTA alert on the account.',
  })
  .output(AlertDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountOrderStatusOrderId = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/order/status/{orderId}',
    tags: ['Trading Orders'],
    summary: 'Status Of A Single Order',
    description:
      'Retrieve the status of a single order. Only displays orders from the current brokerage session. If orders executed on a previous day or session, queries will 503 error.\n',
    successDescription: 'order status',
  })
  .input(
    type({
      orderId: type('string').describe('The IB-assigned order ID of the desired order ticket.'),
    }),
  )
  .output(OrderStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountOrders = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/orders',
    tags: ['Trading Orders'],
    summary: 'List Open Orders',
    description:
      'Returns open orders and filled or cancelled orders submitted during the current brokerage session.',
    successDescription: 'Orders for a specific account',
  })
  .input(
    type({
      'filters?': type(
        "'inactive' | 'pending_submit' | 'pre_submitted' | 'submitted' | 'filled' | 'pending_cancel' | 'cancelled' | 'warn_state' | 'sort_by_time'",
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(LiveOrdersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountPnlPartitioned = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/pnl/partitioned',
    tags: ['Trading Accounts'],
    summary: 'Account Profit And Loss',
    description:
      'Returns updated profit and loss values for the selected account. Initial request will return an empty array in the upnl object.\n',
    successDescription:
      'Refers to "updated PnL". Holds a json object of key-value paired pnl details.',
  })
  .output(PnlPartitionedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountSearchSearchPattern = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/search/{searchPattern}',
    tags: ['Trading Accounts'],
    summary: 'Search Dynamic Accounts',
    description:
      'Returns a list of accounts matching a query pattern set in the request. Broker accounts configured with the DYNACCT property will not receive account information at login. Instead, they must dynamically query then set their account number. Customers without the DYNACCT property will receive a 503 error.\n',
    successDescription: 'Returns all accounts that match the searchPattern string.',
  })
  .input(
    type({
      searchPattern: type('string').describe(
        'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
      ),
    }),
  )
  .output(DynAccountSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountTrades = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/trades',
    tags: ['Trading Orders'],
    summary: 'Trade History',
    description: 'Retrieve a list of trades, up to a maximum of 7 days prior.',
    successDescription: 'trades',
  })
  .input(
    type({
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(TradesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAccountIdAlerts = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/{accountId}/alerts',
    tags: ['Trading Alerts'],
    summary: 'List All Alerts',
    description: 'Retrieve a list of all alerts attached to the provided account.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .input(
    type({
      accountId: type('string').describe(
        'Identifier for the unique account to retrieve information from.',
      ),
    }),
  )
  .output(AlertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAccountIdSummary = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/{accountId}/summary',
    tags: ['Trading Accounts'],
    summary: 'Summary Of Account Values',
    description: 'Provides a general overview of the account details such as balance values.',
    successDescription:
      'Provides a general overview of the account details such as balance values.',
  })
  .input(
    type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    }),
  )
  .output(AccountSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAccountIdSummaryAvailableFunds = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/{accountId}/summary/available_funds',
    tags: ['Trading Accounts'],
    summary: 'Summary Of Available Funds',
    description:
      'Provides a summary specific for avilable funds giving more depth than the standard /summary endpoint.',
    successDescription: 'Indicates a successful return of available funds.',
  })
  .input(
    type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    }),
  )
  .output(AvailableFundsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAccountIdSummaryBalances = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/{accountId}/summary/balances',
    tags: ['Trading Accounts'],
    summary: 'Summary Of Account Balances',
    description:
      "Returns a summary of an account's equity and cash balances, in total and by account segment.",
    successDescription: 'Indicates a successful return of available funds.',
  })
  .input(
    type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    }),
  )
  .output(SummaryOfAccountBalancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAccountIdSummaryMargins = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/{accountId}/summary/margins',
    tags: ['Trading Accounts'],
    summary: 'Summary Of Account Margin Usage',
    description: "Returns a summary of an account's margin, in total and by account segment.",
    successDescription: 'Indicates a success request to receive margin balance values.',
  })
  .input(
    type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    }),
  )
  .output(SummaryOfAccountMarginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccountAccountIdSummaryMarketValue = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/account/{accountId}/summary/market_value',
    tags: ['Trading Accounts'],
    summary: 'Summary Of Account Market Value',
    description: "Returns a summary of an account's market value, by currency and asset class.",
    successDescription: 'Indicates a successful market value request.',
  })
  .input(
    type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    }),
  )
  .output(SummaryMarketValueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverAccounts = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/accounts',
    tags: ['Trading Accounts'],
    summary: 'List All Tradable Accounts',
    description:
      'Returns a list of accounts the user has trading access to, their respective aliases and the currently selected account. Note this endpoint must be called before modifying an order or querying open orders.',
    successDescription:
      'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
  })
  .output(UserAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverContractConidAlgos = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/contract/{conid}/algos',
    tags: ['Trading Contracts'],
    summary: 'Search Algos For An Instrument',
    description:
      'Returns supported IB Algos for an instrument. A pre-flight request must be submitted before retrieving information.',
    successDescription: 'Returns a list of available algos and a description of their behavior.',
  })
  .input(
    type({
      conid: type('string').describe('Contract identifier for the requested contract of interest.'),
      'algos?': type("'Adaptive' | 'Vwap'").describe(
        'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
      ),
      'addDescription?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n')
        .describe(
          'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
        ),
      'addParams?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n')
        .describe('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
    }),
  )
  .output(AlgosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverContractConidInfo = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/contract/{conid}/info',
    tags: ['Trading Contracts'],
    summary: 'General Instrument Information',
    description: 'Requests full contract details for the given conid.',
    successDescription: 'Returns detailed information for the passed contract.',
  })
  .input(
    type({
      conid: type('string').describe('Contract identifier for the requested contract of interest.'),
    }),
  )
  .output(ContractInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverContractConidInfoAndRules = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/contract/{conid}/info-and-rules',
    tags: ['Trading Contracts'],
    summary: 'Instrument Info And Market Rules',
    description:
      'Requests full contract details and trading rules for the given conid. A follow-up request will provide additional trading rules.\n',
    successDescription: 'Returns all contract information and trading rules for the contract.',
  })
  .input(
    type({
      conid: type('string').describe('Contract identifier for the requested contract of interest.'),
    }),
  )
  .output(type(ContractInfoSchema).and(type({ 'rules?': ContractRulesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverCurrencyPairs = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/currency/pairs',
    tags: ['Trading Contracts'],
    summary: 'Available Currency Pairs',
    description: 'Obtains available currency pairs corresponding to the given target currency.',
    successDescription:
      'Returns a list of valid forex pairs for the given currency. The currency can apply as both the target or base currency.',
  })
  .input(
    type({
      currency: type('string').describe(
        'Specify the target currency you would like to receive official pairs of.',
      ),
    }),
  )
  .output(CurrencyPairsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverExchangerate = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/exchangerate',
    tags: ['Trading Contracts'],
    summary: 'Currency Exchange Rate',
    description: 'Obtains the exchange rates of the currency pair.',
    successDescription:
      'Successful requests return the currency exchange rate of the target currency value divided by the source currency.',
  })
  .input(
    type({
      target: type('string').describe('Specify the quote currency to request data for.'),
      source: type('string').describe('Specify the base currency to request data for.'),
    }),
  )
  .output(
    type({ 'rate?': type('number').describe('Returns the exchange rate for the currency pair.') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverMarketdataHistory = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/marketdata/history',
    tags: ['Trading Market Data'],
    summary: 'Historical OHLC Bar Data',
    description: 'Request historical data for an instrument in the form of OHLC bars.',
    successDescription: 'Historical data query successfully returned data.',
  })
  .input(
    type({
      conid: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      period: type('string'),
      bar: type('string'),
      'exchange?': type('string'),
      'outsideRth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startTime?': UtcDateTimeSchema,
      'direction?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('-1n | 1n'),
      'source?': type('string'),
    }),
  )
  .output(
    type(type(IserverHistoryBidAskResponseSchema).or(IserverHistoryLastResponseSchema)).or(
      IserverHistoryMidpointResponseSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverMarketdataSnapshot = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/marketdata/snapshot',
    tags: ['Trading Market Data'],
    summary: 'Live Market Data Snapshot',
    description:
      'Get Market Data for the given conid(s). A pre-flight request must be made prior to ever receiving data. For some fields, it may take more than a few moments to receive information. See response fields for a list of available fields that can be request via fields argument. The endpoint /iserver/accounts must be called prior to /iserver/marketdata/snapshot. For derivative contracts the endpoint /iserver/secdef/search must be called first.\n',
    successDescription: 'Successfully requested market data',
  })
  .input(
    type({
      conids: type('string').describe(
        'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
      ),
      'fields?': MdFieldsSchema,
    }),
  )
  .output(IserverSnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverMarketdataUnsubscribeall = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/marketdata/unsubscribeall',
    tags: ['Trading Market Data'],
    summary: 'Close All Backend Data Streams',
    description:
      'Instruct IServer to close all of its open backend data streams for all instruments.',
    successDescription: 'Indicates a successful request to unsubscribe all streams.',
  })
  .output(
    type({
      'unsubscribed?': type('boolean').describe(
        "The sole key 'unsubscribed' will have boolean value true.",
      ),
    }).describe('Indicates a successful request to unsubscribe all streams.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverScannerParams = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/scanner/params',
    tags: ['Trading Scanner'],
    summary: 'Get Valid IServer Scanner Parameters',
    description:
      'Returns an xml file containing all available parameters to be sent for the Iserver scanner request.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .output(IserverScannerParamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverSecdefBondFilters = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/secdef/bond-filters',
    tags: ['Trading Contracts'],
    summary: 'Search Bond Filter Information',
    description:
      'Request a list of filters relating to a given Bond issuerID. The issuerId is retrieved from /iserver/secdef/search and can be used in /iserver/secdef/info?issuerId={issuerId} for retrieving conIds.',
    successDescription:
      'Successful requests return the currency exchange rate of the target currency value divided by the source currency.',
  })
  .input(
    type({
      symbol: type('string').describe('This should always be set to "BOND"'),
      issuerId: type('string').describe(
        'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
      ),
    }),
  )
  .output(BondFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverSecdefInfo = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/secdef/info',
    tags: ['Trading Contracts'],
    summary: 'Instrument Attributes Detail',
    description: 'Returns the attributes of the instrument.',
    successDescription: "Successful response containing a contract's security definition.",
  })
  .input(
    type({
      'conid?': type('string').describe(
        'Contract identifier of the underlying. May also pass the final derivative conid directly.',
      ),
      'sectype?': type('unknown').describe('Security type of the requested contract of interest.'),
      'month?': type('unknown').describe('Expiration month for the given derivative.'),
      'exchange?': type('unknown').describe(
        'Designate the exchange you wish to receive information for in relation to the contract.',
      ),
      'strike?': type('unknown').describe(
        'Set the strike price for the requested contract details',
      ),
      'right?': type("'C' | 'P'").describe(
        'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
      ),
      'issuerId?': type('string').describe('Set the issuerId for the given bond issuer type.'),
      'filters?': type('unknown').describe(
        'comma separted list of additional filters. Applicable when SecTyp is BOND',
      ),
    }),
  )
  .output(SecDefInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverSecdefStrikes = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/secdef/strikes',
    tags: ['Trading Contracts'],
    summary: 'Search Strikes For An Underlier',
    description:
      'Returns lists of valid strikes for options contracts on a given underlier, for all currently trading expirations. The /iserver/secdef/search endpoint must be called prior for the underlying. Otherwise empty arrays will return for "puts" and "calls".\n',
    successDescription: "Successful response containing a contract's security definition.",
  })
  .input(
    type({
      conid: type('string').describe(
        'Contract identifier of the underlying. May also pass the final derivative conid directly.',
      ),
      sectype: type("'OPT' | 'FOP' | 'WAR'").describe(
        'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
      ),
      month: type('string').describe(
        'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
      ),
      'exchange?': type('string').describe(
        'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
      ),
    }),
  )
  .output(
    type({
      'call?': type(type('number').describe('strike price'))
        .array()
        .describe(
          'Array containing a series of comma separated values representing potential call strikes for the instrument.',
        ),
      'put?': type(type('number').describe('strike price'))
        .array()
        .describe(
          'Array containing a series of comma separated values representing potential put strikes for the instrument.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiIserverWatchlists = os
  .route({
    method: 'GET',
    path: '/v1/api/iserver/watchlists',
    tags: ['Trading Watchlists'],
    summary: 'Return All Saved Watchlists',
    description:
      'Returns all saved watchlists stored on IB backend for the username in use in the current Web API session.',
    successDescription: 'Historical data query successfully returned data.',
  })
  .input(type({ 'SC?': type("'USER_WATCHLIST'") }))
  .output(WatchlistsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccounts = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/accounts',
    tags: ['Trading Portfolio'],
    summary: 'List All Accounts',
    description: 'return accounts',
    successDescription: 'returned array with user account',
  })
  .output(
    type(AccountAttributesSchema)
      .array()
      .describe('Array of objects representing accounts in the structure.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioPositionsConid = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/positions/{conid}',
    tags: ['Trading Portfolio'],
    summary: 'All Account Positions In An Instrument',
    description: 'Get positions in accounts for a given instrument (no secDef await control)',
    successDescription: 'Object containing positions in the requested conid broken out by account.',
  })
  .input(
    type({
      conid: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Conid of the instrument for which positions are requested.'),
    }),
  )
  .output(type({ '[string]': IndividualPositionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioSubaccounts = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/subaccounts',
    tags: ['Trading Portfolio'],
    summary: 'List All Subaccounts',
    description: 'Retrieve attributes of the subaccounts in the account structure.',
    successDescription: 'Array of objects representing accounts in the structure.',
  })
  .output(type(AccountAttributesSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioSubaccounts2 = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/subaccounts2',
    tags: ['Trading Portfolio'],
    summary: 'Portfolio Subaccounts (Large Account Structures)',
    description:
      'Used in tiered account structures (such as Financial Advisor and IBroker Accounts) to return a list of sub-accounts, paginated up to 1000 accounts per page, for which the user can view position and account-related information.  This endpoint must be called prior to calling other /portfolio endpoints for those sub-accounts. If you have less than 100 sub-accounts use /portfolio/subaccounts.  To query a list of accounts the user can trade, see /iserver/accounts.\n',
    successDescription: 'response with subaccount definitions',
  })
  .input(
    type({
      accountId: type('string').describe('accountId'),
      'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set if request should be made without caching.'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe(
          'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
        ),
      'pageSize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
        .describe('Number of accounts to return per page.'),
    }),
  )
  .output(Subaccounts2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdAllocation = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/allocation',
    tags: ['Trading Portfolio'],
    summary: 'Account Allocations',
    description: "Get an account's allocations by asset class, sector group, and sector.",
    successDescription: 'response with allocations',
  })
  .input(
    type({
      accountId: type('string').describe('Account ID whose allocations are requested.'),
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
      ),
    }),
  )
  .output(PortfolioAllocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdComboPositions = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/combo/positions',
    tags: ['Trading Portfolio'],
    summary: 'Combination Positions',
    description:
      'Provides all positions held in the account acquired as a combination, including values such as ratios, size, and market value.',
    successDescription: 'response with combo position definitions',
  })
  .input(
    type({
      'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set if request should be made without caching.'),
    }),
  )
  .output(ComboPositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdLedger = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/ledger',
    tags: ['Trading Portfolio'],
    summary: 'Account Ledger',
    description: "Get the given account's ledger data detailing its balances by currency.",
    successDescription: 'ledger',
  })
  .input(
    type({
      accountId: type('string').describe('Account ID whose ledger data is requested.'),
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
      ),
    }),
  )
  .output(LedgerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdMeta = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/meta',
    tags: ['Trading Portfolio'],
    summary: 'Account Attributes',
    description: "Get a single account's attributes and capabilities.",
    successDescription: "An account's attributes",
  })
  .input(type({ accountId: type('string').describe('Account ID whose attributes are requested.') }))
  .output(AccountAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdPositionConid = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/position/{conid}',
    tags: ['Trading Portfolio'],
    summary: 'Account Position In An Instrument',
    description: 'Get position for a given instrument in a single account.',
    successDescription: 'Position details by conid',
  })
  .input(
    type({
      accountId: type('string').describe(
        'Account ID whose position in the given instrument is requested.',
      ),
      conid: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Conid of the instrument whose position in the account is requested.'),
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      ),
    }),
  )
  .output(IndividualPositionArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdPositionsPageId = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/positions/{pageId}',
    tags: ['Trading Portfolio'],
    summary: 'Account Positions',
    description: 'Get all positions in an account.',
    successDescription: 'positions',
  })
  .input(
    type({
      accountId: type('string').describe('Account ID whose positions are requested.'),
      pageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
        ),
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      ),
      'sort?': type('unknown').describe(
        'sorting of result positions by specified field. Defaulted to "name" field.',
      ),
      'direction?': type('unknown').describe(
        'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
      ),
      'waitForSecDef?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
        ),
    }),
  )
  .output(
    type(IndividualPositionSchema)
      .array()
      .describe('Array of objects reflecting all positions in the given account.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolioAccountIdSummary = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio/{accountId}/summary',
    tags: ['Trading Portfolio'],
    summary: 'Account Portfolio Summary',
    description: 'Returns detailed summary of account values, by segment where appropriate.',
    successDescription: 'response with summary definitions',
  })
  .input(
    type({
      accountId: type('string').describe('accountId'),
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
      ),
    }),
  )
  .output(PortfolioSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiPortfolio2AccountIdPositions = os
  .route({
    method: 'GET',
    path: '/v1/api/portfolio2/{accountId}/positions',
    tags: ['Trading Portfolio'],
    summary: 'Account Positions (NEW)',
    description:
      'Returns a list of positions for the given account. /v1/api/portfolio/accounts or /portfolio/subaccounts must be called prior to this endpoint. This endpoint provides near-real time updates and removes caching otherwise found in the /portfolio/{accountId}/positions/{pageId} endpoint.\n',
    successDescription: 'response with position details',
  })
  .input(
    type({
      accountId: type('string').describe('accountId'),
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      ),
      'direction?': type("'a' | 'd'").describe(
        'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
      ),
    }),
  )
  .output(Portfolio2PositionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiSsoValidate = os
  .route({
    method: 'GET',
    path: '/v1/api/sso/validate',
    tags: ['Trading Session'],
    summary: 'Validate SSO Web API Session',
    description: 'Validates the current session for the SSO user.',
    successDescription: 'An array of objects detailing contract information.',
  })
  .output(SsoValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiTrsrvAllConids = os
  .route({
    method: 'GET',
    path: '/v1/api/trsrv/all-conids',
    tags: ['Trading Contracts'],
    summary: 'List All Stock Conids By Exchange',
    description:
      'Send out a request to retrieve all contracts made available on a requested exchange. This returns all contracts that are tradable on the exchange, even those that are not using the exchange as their primary listing.',
    successDescription: "Successful response containing a contract's security definition.",
  })
  .input(
    type({
      exchange: type('string').describe(
        'Exchange from which derivatives should be retrieved from.',
      ),
      'assetClass?': type('unknown').describe('asset class'),
    }),
  )
  .output(
    type(
      type({
        'ticker?': type('string').describe('The ticker symbol of the contract.'),
        'conid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The contract identifier of the returned contract.'),
        'exchange?': type('string').describe('The primary exchange of the returned contract.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiTrsrvFutures = os
  .route({
    method: 'GET',
    path: '/v1/api/trsrv/futures',
    tags: ['Trading Contracts'],
    summary: 'Search Futures By Symbol',
    description: 'Returns a list of non-expired future contracts for given symbol(s)',
    successDescription: "Successful response containing a contract's security definition.",
  })
  .input(
    type({
      symbols: type('string').describe(
        'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
      ),
      'exchange?': type('string').describe('Primary listing exchange for the Future.'),
    }),
  )
  .output(FeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiTrsrvSecdef = os
  .route({
    method: 'GET',
    path: '/v1/api/trsrv/secdef',
    tags: ['Trading Contracts'],
    summary: 'Instrument Definition Detail',
    description: 'Returns a list of security definitions for the given conids.',
    successDescription: "Successful response containing a contract's security definition.",
  })
  .input(type({ conids: type('string').describe('A comma separated series of contract IDs.') }))
  .output(TrsrvSecDefResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiTrsrvSecdefSchedule = os
  .route({
    method: 'GET',
    path: '/v1/api/trsrv/secdef/schedule',
    tags: ['Trading Contracts'],
    summary: 'Trading Schedule By Symbol',
    description: 'Returns the trading schedule up to a month for the requested contract.',
    successDescription: 'Returns the trading schedule up to a month for the requested contract.',
  })
  .input(
    type({
      assetClass: type(
        "'STK' | 'OPT' | 'FUT' | 'CFD' | 'WAR' | 'SWP' | 'FND' | 'BND' | 'ICS'",
      ).describe(
        'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
      ),
      symbol: type('string').describe('Specify the symbol for your contract.'),
      'exchange?': type('string').describe('Specify the primary exchange of your contract.'),
      'exchangeFilter?': type('string').describe(
        'Specify all exchanges you want to retrieve data from.',
      ),
    }),
  )
  .output(TradingScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiTrsrvStocks = os
  .route({
    method: 'GET',
    path: '/v1/api/trsrv/stocks',
    tags: ['Trading Contracts'],
    summary: 'Search Stocks By Symbol',
    description: 'Returns an object contains all stock contracts for given symbol(s)',
    successDescription: "Successful response containing a contract's security definition.",
  })
  .input(
    type({
      symbols: type('string').describe(
        'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
      ),
    }),
  )
  .output(StocksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApiWs = os
  .route({
    method: 'GET',
    path: '/v1/api/ws',
    tags: ['Trading Websocket'],
    summary: 'Open Websocket',
    description: 'Open websocket.',
  })
  .input(type({ 'bearer_token?': type('string'), 'oauth_token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ApiFyiDeliveryoptionsEmail = os
  .route({
    method: 'PUT',
    path: '/v1/api/fyi/deliveryoptions/email',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Toggle Email Delivery',
    description: "Enable or disable your account's primary email to receive notifications.",
    successDescription: 'Successfully enabled or disabled your email notifications.',
  })
  .input(
    type({
      enabled: type('unknown').describe(
        'Enable or disable your email. Value format: true: Enable; false: Disable\n',
      ),
    }),
  )
  .output(FyiVTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ApiFyiNotificationsNotificationId = os
  .route({
    method: 'PUT',
    path: '/v1/api/fyi/notifications/{notificationId}',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Mark Notification Read',
    description: 'Mark a particular notification message as read or unread.',
    successDescription: 'Successfully enabled or disabled your email notifications.',
  })
  .input(
    type({
      notificationId: type('unknown').describe(
        'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
      ),
    }),
  )
  .output(NotificationReadAcknowledgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ApiFyiDeliveryoptionsDeviceId = os
  .route({
    method: 'DELETE',
    path: '/v1/api/fyi/deliveryoptions/{deviceId}',
    tags: ['Trading FYIs and Notifications'],
    summary: 'Delete A Device',
    description: 'Delete a specific device from our saved list of notification devices.',
    successDescription:
      'No response message is returned. Instead, you will only receive an empty string with a 200 OK status code indicating a successfully deleted account.',
  })
  .input(
    type({
      deviceId: type('unknown').describe(
        "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ApiIserverAccountAccountIdAlertAlertId = os
  .route({
    method: 'DELETE',
    path: '/v1/api/iserver/account/{accountId}/alert/{alertId}',
    tags: ['Trading Alerts'],
    summary: 'Delete An Alert',
    description:
      'Permanently delete an existing alert. Deleting an MTA alert will reset it to the default state.',
    successDescription: 'An object containing details on the deleted endpoint.',
  })
  .input(
    type({
      accountId: type('string'),
      alertId: type('string').describe(
        'order_id returned from the original alert creation, or from the list of available alerts.',
      ),
    }),
  )
  .output(AlertDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
