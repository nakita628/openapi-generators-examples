import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ApiFaFaPresetGet: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          }),
      }),
    )
    .output(ModelPresetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaFaPresetSave: t.procedure
    .input(ModelPresetsResponseSchema)
    .output(
      z.object({
        error: z
          .string()
          .meta({ description: 'Report the behavior when attempting to save.' })
          .exactOptional(),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        subscriptionStatus: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Describes if the model is in polling mode.' })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Signifies that the request was successfully submitted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaIsFullMaster: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        isFullMaster: z
          .boolean()
          .meta({ description: 'True if the authenticated advisor is a full master account.' })
          .exactOptional(),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          })
          .exactOptional(),
        subscriptionStatus: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Describes if the model is in polling mode.', examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelAccountsDetails: t.procedure
    .input(
      z.object({
        calcPnls: z
          .boolean()
          .meta({ description: 'Determine if Profit and Loss values' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Request model to pull account details from.' })
          .exactOptional(),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accountInfoList: z
          .array(
            z.object({
              account: z.string().meta({ description: 'Account identifier.' }).exactOptional(),
              accountImbalance: z
                .string()
                .meta({ description: "Account's imbalance from the target allocation." })
                .exactOptional(),
              alias: z.string().meta({ description: 'Account alias.' }).exactOptional(),
              baseCcyAccount: z
                .string()
                .meta({ description: 'Base currency of the account.' })
                .exactOptional(),
              costBasis: z.string().meta({ description: 'Cost basis.' }).exactOptional(),
              exchangeRate: z
                .number()
                .meta({
                  description:
                    'Exchange rate of the account base currency to the model base currency.',
                })
                .exactOptional(),
              nlv: z
                .string()
                .meta({ description: 'The net liquidation value of the instrument.' })
                .exactOptional(),
              numInstrumentsOutsideRange: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The number of instruments held by the account outside of the alloted range from the presets.',
                })
                .exactOptional(),
              unrealizedPnL: z
                .string()
                .meta({
                  description: 'The unrealized profit and loss of the model within the account.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Collection of accounts held in the model.' })
          .exactOptional(),
        baseCcyMaster: z
          .string()
          .meta({ description: 'Base currency of the model.' })
          .exactOptional(),
        model: z.string().meta({ description: 'Model retrieving accounts from.' }).exactOptional(),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier for the request.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelCashAnalyzer: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    )
    .output(CashAnalyzerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivest: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Define the model to invest accounts into.' })
          .exactOptional(),
        accountList: z
          .array(
            z.object({
              account: z
                .string()
                .meta({ description: 'Account identifier to invest.' })
                .exactOptional(),
              amtToInvest: z
                .number()
                .meta({ description: 'Amount of cash to invest in the model from the account.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Collection of accounts to invest in a model.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        reqID: z
          .string()
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: ['540607'],
          })
          .exactOptional(),
        subscriptionStatus: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Describes if the model is in polling mode.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivestPositions: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Define the model to retrieve accounts from.' })
          .exactOptional(),
        subscriptionStatus: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Describes if the model is in polling mode.' })
          .exactOptional(),
      }),
    )
    .output(GetInvestedAccountsSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelList: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          }),
      }),
    )
    .output(ModelListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelPositions: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540609],
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Name of your model.', examples: ['Sample-Model'] })
          .exactOptional(),
        sortField: z
          .enum([
            'actual',
            'actualRangeMax',
            'actualRangeMin',
            'ccy',
            'conid',
            'dlv',
            'instrumentImbalance',
            'instrument',
            'mismatchType',
            'mv',
            'position',
            'target',
          ])
          .meta({
            description:
              "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
          })
          .exactOptional(),
        sortDirection: z
          .enum(['ASC', 'DESC'])
          .meta({
            description:
              'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum number of positions to return.', examples: [10] })
          .exactOptional(),
      }),
    )
    .output(ModelPositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToExistingTargets: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        model: z
          .string()
          .meta({ description: 'Name of the model to rebalance.', examples: ['Sample-Model'] }),
        subscriptionKey: z
          .string()
          .meta({
            description:
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
          })
          .exactOptional(),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToNewTargets: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398896],
          }),
        model: z
          .string()
          .meta({ description: 'Name of the model to rebalance.', examples: ['Sample-Model'] }),
        positionTargets: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier for the instrument to target.',
                  examples: [1715006],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  examples: [0],
                })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Full replacement list of position targets for the model.' }),
        cashTargets: z
          .array(
            z.object({
              ccy: z
                .string()
                .meta({
                  description: 'Currency code of the cash target (ISO 4217).',
                  examples: ['USD'],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description:
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  examples: [0],
                })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({
                  description:
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Full replacement list of currency cash targets for the model.' }),
        subscriptionKey: z
          .string()
          .meta({
            description:
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
          })
          .exactOptional(),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToSpecificTargets: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        model: z
          .string()
          .meta({ description: 'Name of the model to rebalance.', examples: ['MODEL-API-DEMO'] }),
        positionTargets: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier for the instrument to target.',
                  examples: [268084],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  examples: [0],
                })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    )
    .output(RebalanceAllocationPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSave: t.procedure
    .input(
      z.object({
        cashTargets: z
          .array(
            z.object({
              ccy: z
                .string()
                .meta({ description: 'Currency code to hold positions.', examples: ['USD'] })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description: 'Percentage of model to distribute to the given currency.',
                  examples: [0],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array target cash objects' }),
        desc: z
          .string()
          .meta({ description: 'Personal description of model to read in IBKR GUI elements.' }),
        isStatic: z
          .boolean()
          .meta({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
        model: z.string().meta({ description: 'Name of your model.', examples: ['Sample-Model'] }),
        positionTargets: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier, conid, to designate which security to hold.',
                  examples: [265598],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description: 'Percentage of model to distribute to the given currency.',
                  examples: [0],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List containing all contracts to hold in the model.' }),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540607],
          }),
      }),
    )
    .output(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540607],
          })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Signifies that the request was successfully submitted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSubmitTransfers: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        fpOrderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Signifies that the request was successfully submitted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSummary: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540609],
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Name of your model.', examples: ['Sample-Model'] })
          .exactOptional(),
      }),
    )
    .output(ModelSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelTwsInvestDivest: t.procedure
    .input(
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398889],
          }),
        account: z
          .string()
          .meta({
            description:
              'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
            examples: ['DU12349'],
          })
          .exactOptional(),
        accountList: z
          .array(z.string())
          .meta({
            description:
              'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
            examples: [['DU12349', 'DU12350', 'DU12351']],
          })
          .exactOptional(),
        group: z
          .string()
          .meta({
            description:
              'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
            examples: ['Group1'],
          })
          .exactOptional(),
        modelList: z
          .array(
            z.object({
              investCurrency: z
                .string()
                .meta({
                  description: 'Currency (ISO 4217) of the invest/divest amount.',
                  examples: ['USD'],
                })
                .exactOptional(),
              amtToInvest: z
                .number()
                .meta({
                  description:
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  examples: [1000],
                })
                .exactOptional(),
              model: z
                .string()
                .meta({
                  description: 'Destination model for the invest/divest instruction.',
                  examples: ['MODEL-API-DEMO'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of invest/divest instructions, one per model destination.' }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    )
    .output(TwsInvestDivestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFyiDeliveryoptionsDevice: t.procedure
    .input(FyiEnableDeviceOptionSchema)
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFyiSettingsTypecode: t.procedure
    .input(
      z.object({
        typecode: TypecodesSchema,
        enabled: z
          .boolean()
          .meta({ description: 'the notification should be enabled or disabled.' })
          .exactOptional(),
      }),
    )
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccount: t.procedure
    .input(
      z.object({
        acctId: z
          .string()
          .meta({
            description: 'Identifier for the unique account to retrieve information from.',
            examples: ['U1234567'],
          })
          .exactOptional(),
      }),
    )
    .output(SetAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationGroup: t.procedure.output(AllocationGroupsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            examples: ['Group_1_NetLiq'],
          }),
        prev_name: z
          .string()
          .meta({
            description:
              'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
            examples: ['Group_0_NetLiq'],
          })
          .exactOptional(),
        accounts: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description: 'The accountId of a given sub-account.',
                  examples: ['U1234567'],
                }),
              amount: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  examples: [10],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            examples: ['Group_1_NetLiq'],
          }),
        accounts: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description: 'The accountId of a given sub-account.',
                  examples: ['U1234567'],
                }),
              amount: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  examples: [10],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupDelete: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of an existing allocation group.',
            examples: ['Group_1_NetLiq'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupSingle: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of an existing allocation group.',
            examples: ['Group_1_NetLiq'],
          }),
      }),
    )
    .output(AllocationGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationPresets: t.procedure.output(PresetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApiIserverAccountAllocationPresets: t.procedure
    .input(PresetsSchema)
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ description: 'Signifies that the request was successfully submitted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlert: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['U1234567'] }),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'optional; used in case of modification and represent Alert Id' })
          .exactOptional(),
        alertName: z.string().meta({ description: 'Alert name.' }),
        alertMessage: z.string().meta({ description: 'Alert message which will be sent' }),
        alertRepeatable: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
          }),
        email: z
          .string()
          .meta({ description: 'Email address you want to send email alerts to' })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
          })
          .exactOptional(),
        iTWSOrdersOnly: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
          })
          .exactOptional(),
        outsideRth: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
          }),
        sendMessage: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'allow (1) or disallow (0) alerts to trigger email messages' })
          .exactOptional(),
        showPopup: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'allow (1) or disallow (0) alerts to trigger TWS Pop-up messages' })
          .exactOptional(),
        tif: z.enum(['GTC', 'GTD']).meta({ description: 'Time in Force duration of alert.' }),
        conditions: z
          .array(
            z.object({
              conidex: z
                .string()
                .meta({
                  description: 'Concatenation of conid and exchange. Formatted as "conid@exchange"',
                  examples: ['265598@SMART'],
                }),
              logicBind: z
                .enum(['a', 'o', 'n'])
                .default('a')
                .meta({
                  description:
                    'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
                }),
              operator: z
                .enum(['>=', '<=', '>', '<', '=='])
                .meta({
                  description:
                    'Indicates whether the trigger should be above or below the given value.',
                }),
              timeZone: z
                .string()
                .meta({ description: 'Only needed for some MTA alert condition.' })
                .exactOptional(),
              triggerMethod: z
                .string()
                .meta({ description: 'Pass the string representation of zero, "0"' }),
              type: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(
                  z.union([
                    z.literal(1n),
                    z.literal(3n),
                    z.literal(4n),
                    z.literal(5n),
                    z.literal(6n),
                    z.literal(7n),
                    z.literal(8n),
                    z.literal(9n),
                  ]),
                )
                .meta({
                  description:
                    'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
                }),
              value: z.string().default('*').meta({ description: 'Trigger value based on Type.' }),
            }),
          )
          .meta({ description: 'Container for all conditions applied for an alert to trigger.' }),
      }),
    )
    .output(AlertCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlertActivate: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['U1234567'] }),
        alertId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The alert Identifier' }),
        alertActive: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(1n), z.literal(0n)]))
          .meta({
            description: 'Set whether or not the alert should be active (1) or inactive (0).',
          }),
      }),
    )
    .output(AlertActivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['DU123456'] }),
        orderId: z.string().meta({ examples: ['1799796559'] }),
        acctId: z
          .string()
          .meta({ description: 'Receiving account of the order ticket.' })
          .exactOptional(),
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'IB contract ID of the instrument.' }),
        conidex: z
          .string()
          .meta({
            description: 'Contract ID and routing destination together in format 123456@EXCHANGE.',
          })
          .exactOptional(),
        secType: z.string().meta({ description: 'IB asset class identifier.' }).exactOptional(),
        cOID: z
          .string()
          .meta({
            description:
              'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
          })
          .exactOptional(),
        parentId: z
          .string()
          .meta({
            description:
              'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
          })
          .exactOptional(),
        listingExchange: z
          .string()
          .meta({ description: 'The listing exchange of the instrument.' })
          .exactOptional(),
        isSingleGroup: z
          .boolean()
          .meta({
            description:
              'Indicates that all orders in the containing array are to be treated as an OCA group.',
          })
          .exactOptional(),
        outsideRTH: z
          .boolean()
          .meta({
            description:
              'Instructs IB to permit the order to execute outside of regular trading hours.',
          })
          .exactOptional(),
        allOrNone: z
          .boolean()
          .meta({
            description: 'Instructs IB to execute the order  entirely or not execute at all.',
          })
          .exactOptional(),
        auxPrice: z
          .number()
          .meta({
            description: 'Additional price value used in certain order types, such as stop orders.',
          })
          .exactOptional(),
        ticker: z
          .string()
          .meta({ description: 'Ticker symbol of the instrument.' })
          .exactOptional(),
        trailingAmt: z
          .number()
          .meta({ description: 'Offset used with Trailing orders.' })
          .exactOptional(),
        trailingType: z
          .enum(['amt', '%'])
          .meta({ description: 'Specifies the type of trailing used with a Trailing order.' })
          .exactOptional(),
        referrer: z
          .string()
          .meta({ description: 'IB internal identifier for order entry UI element.' })
          .exactOptional(),
        cashQty: z
          .number()
          .meta({ description: 'Quantity of currency used with cash quantity orders.' })
          .exactOptional(),
        useAdaptive: z
          .boolean()
          .meta({ description: 'Instructs IB to apply the Price Management Algo.' })
          .exactOptional(),
        isCcyConv: z
          .boolean()
          .meta({
            description:
              'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
          })
          .exactOptional(),
        orderType: z.string().meta({ description: 'IB order type identifier.' }),
        price: z
          .number()
          .meta({ description: 'Price of the order ticket, where applicable.' })
          .exactOptional(),
        side: z.enum(['BUY', 'SELL']).meta({ description: 'Side of the order ticket.' }),
        tif: z
          .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
          .meta({ description: 'Time in force of the order ticket.' }),
        quantity: z
          .number()
          .meta({ description: 'Quantity of the order ticket in units of the instrument.' }),
        strategy: z
          .string()
          .meta({ description: 'The name of an execution algorithm.' })
          .exactOptional(),
        strategyParameters: z
          .object({
            PLACEHOLDER: z
              .string()
              .meta({
                description:
                  'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
              })
              .exactOptional(),
          })
          .meta({ description: 'Parameters governing the selected algorithm, if applicable.' })
          .exactOptional(),
        extOperator: z
          .string()
          .meta({ description: 'ExtOperator is used to identify external operator' })
          .exactOptional(),
        manualIndicator: z
          .boolean()
          .meta({
            description:
              'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
          })
          .exactOptional(),
        taxOptimizerId: z
          .string()
          .meta({
            description: 'Identifies set of tax lots selected, for gains and losses management.',
          })
          .exactOptional(),
        jsonPayload: z
          .object({
            allocation_profile: z
              .object({
                alloc_type: z
                  .enum(['SHARE', 'CASH'])
                  .meta({
                    description:
                      'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
                  })
                  .exactOptional(),
                allocations: z
                  .array(
                    z.object({
                      account: z
                        .string()
                        .meta({ description: 'Account to allocate trades to.' })
                        .exactOptional(),
                      amount: z
                        .number()
                        .meta({
                          description: 'Allocation to the given account based on the alloc_type.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'List of accounts to allocate a trade and the affiliated quantity.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The assigned contents for how the order should be allocated amongst subaccount(s).',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        OrderSubmitSuccessSchema,
        OrderSubmitErrorSchema,
        OrderReplyMessageSchema,
        AdvancedOrderRejectSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['DU123456'] }),
        orderId: z.string().meta({ examples: ['1799796559'] }),
        extOperator: z.string().exactOptional(),
        manualIndicator: z.boolean().exactOptional(),
        manualCancelTime: z
          .string()
          .meta({ examples: ['1799796559'] })
          .exactOptional(),
      }),
    )
    .output(z.xor([OrderCancelSuccessSchema, OrderSubmitErrorSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrders: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['DU123456'] }),
        orders: z
          .array(SingleOrderSubmissionRequestSchema)
          .meta({
            description:
              'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        OrderSubmitSuccessSchema,
        OrderReplyMessageSchema,
        OrderSubmitErrorSchema,
        AdvancedOrderRejectSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrdersWhatif: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['DU123456'] }),
        orders: z
          .array(SingleOrderSubmissionRequestSchema)
          .meta({
            description:
              'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
          })
          .exactOptional(),
      }),
    )
    .output(OrderPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountModelCodeOrders: t.procedure
    .input(
      z.object({
        modelCode: z.string().meta({ examples: ['Sample-Model'] }),
        orders: z
          .array(
            z.object({
              acctId: z
                .string()
                .meta({
                  description: 'Sub-account identifier the order applies to under the model.',
                  examples: ['DU12345'],
                })
                .exactOptional(),
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier for the instrument to trade.',
                  examples: [265598],
                })
                .exactOptional(),
              conidex: z
                .string()
                .meta({
                  description:
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  examples: ['265598@SMART'],
                })
                .exactOptional(),
              secType: z
                .string()
                .meta({
                  description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
                  examples: ['STK'],
                })
                .exactOptional(),
              cOID: z
                .string()
                .meta({
                  description:
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  examples: ['my-model-order-001'],
                })
                .exactOptional(),
              parentId: z
                .string()
                .meta({
                  description:
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                })
                .exactOptional(),
              orderType: z
                .enum(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT'])
                .meta({ description: 'Order type.', examples: ['MKT'] })
                .exactOptional(),
              listingExchange: z
                .string()
                .meta({
                  description: 'Preferred listing exchange for the instrument.',
                  examples: ['SMART'],
                })
                .exactOptional(),
              isSingleGroup: z
                .boolean()
                .meta({ description: 'True to submit the order set as a single OCA group.' })
                .exactOptional(),
              outsideRTH: z
                .boolean()
                .meta({
                  description: 'True to allow the order to execute outside regular trading hours.',
                })
                .exactOptional(),
              price: z
                .number()
                .meta({
                  description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
                })
                .exactOptional(),
              auxPrice: z
                .number()
                .meta({
                  description:
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                })
                .exactOptional(),
              side: z
                .enum(['BUY', 'SELL'])
                .meta({ description: 'Order side.', examples: ['BUY'] })
                .exactOptional(),
              ticker: z
                .string()
                .meta({ description: 'Instrument ticker symbol.', examples: ['AAPL'] })
                .exactOptional(),
              tif: z
                .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
                .meta({ description: 'Time in force for the order.', examples: ['DAY'] })
                .exactOptional(),
              trailingAmt: z
                .number()
                .meta({ description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.' })
                .exactOptional(),
              trailingType: z
                .enum(['amt', '%'])
                .meta({ description: 'Trailing amount type.' })
                .exactOptional(),
              referrer: z
                .string()
                .meta({
                  description: 'Optional referrer identifier used for internal tracking.',
                  examples: ['ModelPortfolio'],
                })
                .exactOptional(),
              quantity: z
                .number()
                .meta({
                  description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
                  examples: [100],
                })
                .exactOptional(),
              cashQty: z
                .number()
                .meta({
                  description:
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                })
                .exactOptional(),
              fxQty: z
                .number()
                .meta({ description: 'FX quantity for currency conversion orders.' })
                .exactOptional(),
              useAdaptive: z
                .boolean()
                .meta({ description: 'True to route the order using the IB Adaptive algorithm.' })
                .exactOptional(),
              isCcyConv: z
                .boolean()
                .meta({ description: 'True if the order is a currency conversion order.' })
                .exactOptional(),
              allocationMethod: z
                .string()
                .meta({
                  description:
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  examples: ['AvailableEquity'],
                })
                .exactOptional(),
              strategy: z
                .string()
                .meta({ description: 'Optional algorithmic execution strategy name.' })
                .exactOptional(),
              strategyParameters: z
                .object({})
                .meta({ description: 'Parameters passed to the selected algorithmic strategy.' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Collection of order instructions to submit against the model portfolio.',
          }),
      }),
    )
    .output(
      z.array(
        z.object({
          order_id: z
            .string()
            .meta({ description: 'Identifier of the submitted model portfolio order.' })
            .exactOptional(),
          order_status: z
            .string()
            .meta({
              description:
                'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
            })
            .exactOptional(),
          encrypt_message: z
            .string()
            .meta({ description: 'Internal encrypted acknowledgement of the submission.' })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
            })
            .exactOptional(),
          message: z
            .array(z.string())
            .meta({
              description:
                'Confirmation prompts that must be acknowledged before the order is transmitted.',
            })
            .exactOptional(),
          isSuspended: z
            .boolean()
            .meta({ description: 'True if the order is suspended pending reply confirmation.' })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAuthSsodhInit: t.procedure
    .input(BrokerageSessionInitRequestSchema)
    .output(BrokerageSessionStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAuthStatus: t.procedure.output(BrokerageSessionStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApiIserverContractRules: t.procedure
    .input(
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contract identifier for the interested contract.' }),
        isBuy: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          })
          .exactOptional(),
        modifyOrder: z
          .boolean()
          .default(false)
          .meta({ description: 'Used to find trading rules related to an existing order.' })
          .exactOptional(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Specify the order identifier used for tracking a given order.' })
          .exactOptional(),
      }),
    )
    .output(ContractRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverDynaccount: t.procedure
    .input(
      z.object({
        acctId: z
          .string()
          .meta({
            description: 'The account ID that should be set for future requests.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(SetAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverMarketdataUnsubscribe: t.procedure
    .input(
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
            examples: [265598],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          success: z
            .boolean()
            .meta({ description: "The sole key 'success' will have boolean value true." })
            .exactOptional(),
        })
        .meta({ description: 'Acknowledges a successful request.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverNotification: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
            examples: [987654321],
          })
          .exactOptional(),
        reqId: z
          .string()
          .meta({
            description:
              'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
            examples: ['12345'],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
            examples: ['Yes'],
          })
          .exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'Confirms successful reply to the server prompt.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppress: t.procedure
    .input(
      z.object({
        messageIds: z
          .array(
            z
              .enum([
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
              ])
              .meta({
                description:
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
              }),
          )
          .meta({
            description: 'Array of order reply messageId identifier strings to be suppressed.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          status: z
            .string()
            .meta({
              description:
                'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
            })
            .exactOptional(),
        })
        .meta({ description: 'Confirms successful reply to the server prompt.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppressReset: t.procedure
    .output(
      z
        .object({
          status: z
            .string()
            .meta({
              description:
                'Confirms the successful removal of suppression. Always returns "Submitted".',
            })
            .exactOptional(),
        })
        .meta({ description: 'Confirms successful removal of suppression.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverReplyReplyId: t.procedure
    .input(
      z.object({
        replyId: z.string().meta({ examples: ['99097238-9824-4830-84ef-46979aa22593'] }),
        confirmed: z
          .boolean()
          .meta({
            description:
              'Value of true answers the question in the affirmative and proceeds with order submission.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        OrderSubmitSuccessSchema,
        OrderReplyMessageSchema,
        OrderSubmitErrorSchema,
        OrderReplyNotFoundSchema,
        AdvancedOrderRejectSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverScannerRun: t.procedure
    .input(IserverScannerRunRequestSchema)
    .output(IserverScannerRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefSearch: t.procedure
    .input(
      z.object({
        symbol: z
          .string()
          .meta({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            examples: ['AAPL'],
          })
          .exactOptional(),
        secType: z.enum(['STK', 'IND', 'BOND']).default('STK').exactOptional(),
        name: z
          .boolean()
          .meta({
            description:
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          })
          .exactOptional(),
        more: z.boolean().exactOptional(),
        fund: z.boolean().meta({ description: 'fund search' }).exactOptional(),
        fundFamilyConidEx: z.string().exactOptional(),
        pattern: z.boolean().meta({ description: 'pattern search' }).exactOptional(),
        referrer: z.string().exactOptional(),
      }),
    )
    .output(SecdefSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverSecdefSearch: t.procedure
    .input(
      z.object({
        symbol: z
          .string()
          .meta({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            examples: ['AAPL'],
          }),
        secType: z
          .enum(['STK', 'IND', 'BOND'])
          .default('STK')
          .meta({
            description:
              'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
          })
          .exactOptional(),
        name: z
          .boolean()
          .meta({
            description:
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          })
          .exactOptional(),
        more: z.boolean().exactOptional(),
        fund: z.boolean().meta({ description: 'fund search' }).exactOptional(),
        fundFamilyConidEx: z.string().exactOptional(),
        pattern: z.boolean().meta({ description: 'pattern search' }).exactOptional(),
        referrer: z.string().exactOptional(),
      }),
    )
    .output(SecdefSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlist: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1234'] }) }))
    .output(SingleWatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverWatchlist: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          }),
        name: z
          .string()
          .meta({
            description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
          }),
        rows: z
          .array(
            z.object({ C: z.string().meta({ description: 'Conid as string.' }).exactOptional() }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Array of JSON objects corresponding to watchlist rows, one per instruments.',
          }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The submitted watchlist ID.' }).exactOptional(),
        hash: z
          .string()
          .meta({ description: "IB's internal hash of the submitted watchlist." })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The submitted human-readable watchlist name.' })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({
            description:
              'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
          })
          .exactOptional(),
        instruments: z
          .array(z.any())
          .max(0)
          .meta({
            description:
              'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverWatchlist: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1234'] }) }))
    .output(WatchlistDeleteSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiLogout: t.procedure
    .output(
      z.object({
        status: z
          .boolean()
          .meta({ description: 'Confirms that the logout action was performed successfully.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthAccessToken: t.procedure
    .output(
      z.object({
        is_true: z
          .boolean()
          .meta({ description: 'Indicates whether the authorizing username is paper or not.' })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({
            description:
              'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
          })
          .exactOptional(),
        oauth_token_secret: z
          .string()
          .meta({ description: 'OAuth token secret value. Base64-encoded string.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthLiveSessionToken: t.procedure
    .output(
      z.object({
        diffie_hellman_challenge: z
          .string()
          .meta({
            description:
              'Diffie-Hellman challenge value used to compute live session token locally by client.',
          })
          .exactOptional(),
        live_session_token_signature: z
          .string()
          .meta({
            description:
              'Signature value used to validate successful client-side computation of live session token.',
          })
          .exactOptional(),
        live_session_token_expiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthRequestToken: t.procedure
    .output(
      z.object({
        oauth_token: z
          .string()
          .meta({ description: 'Temporary OAuth access token. 20 character hex value.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllocation: t.procedure
    .input(
      z.object({
        acctIds: z.array(
          z
            .string()
            .meta({
              description: 'Include each account ID as a string to receive data for.',
              examples: ['DU123456'],
            }),
        ),
        type: z
          .enum(['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL'])
          .meta({
            description:
              'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          }),
        currency: z
          .string()
          .default('USD')
          .meta({
            description:
              'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          })
          .exactOptional(),
        date: z
          .string()
          .meta({
            description:
              'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description: 'Optional. Model portfolio name to use for the allocation calculation.',
          })
          .exactOptional(),
      }),
    )
    .output(AllocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllperiods: t.procedure
    .input(
      z.object({
        param: z
          .string()
          .meta({
            description: 'only one account. If defined, accounts passed in request body ignored',
          })
          .exactOptional(),
        acctIds: z
          .array(z.string().meta({ examples: ['["DU123456"]'] }))
          .meta({
            description:
              'An array of strings containing each account identifier to retrieve performance details for.',
          })
          .exactOptional(),
      }),
    )
    .output(DetailedContractInformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaPerformance: t.procedure
    .input(
      z.object({
        acctIds: z
          .array(z.any())
          .meta({
            description:
              'An array of strings containing each account identifier to retrieve performance details for.',
          })
          .exactOptional(),
        period: z
          .enum(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'])
          .default('12M')
          .meta({
            description:
              'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
          })
          .exactOptional(),
      }),
    )
    .output(PerformanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaTransactions: t.procedure
    .input(
      z.object({
        acctIds: z
          .array(
            z
              .string()
              .meta({
                description: 'Include each account ID as a string to receive data for.',
                examples: ['DU123456'],
              }),
          )
          .exactOptional(),
        conids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
                examples: [265598],
              }),
          )
          .exactOptional(),
        currency: z
          .string()
          .default('USD')
          .meta({ description: 'Define the currency to display price amounts with.' })
          .exactOptional(),
        days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(90n)
          .meta({ description: 'Specify the number of days to receive transaction data for.' })
          .exactOptional(),
      }),
    )
    .output(TransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPortfolioAccountIdPositionsInvalidate: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose cached portfolio positions will be discarded.',
            examples: ['DU123456'],
          }),
      }),
    )
    .output(
      z.object({
        message: z
          .string()
          .meta({
            description: 'Indicates success or failure of request to discard cached positions.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiTickle: t.procedure.output(TickleResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiAceswsAccountIdSignaturesAndOwners: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({ description: 'The account identifier to receive information for' }),
      }),
    )
    .output(SignatureAndOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiContractTradingSchedule: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
        exchange: z
          .string()
          .meta({
            description:
              'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
          })
          .exactOptional(),
      }),
    )
    .output(ScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastCategoryTree: t.procedure.output(CategoryTreeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiForecastContractDetails: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Provide the contract identifier to retrieve the information for.',
          }),
      }),
    )
    .output(ForecastDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractMarket: t.procedure
    .input(
      z.object({
        underlyingConid: z
          .string()
          .meta({ description: 'Underlying event index contract identifier.' }),
        exchange: z
          .string()
          .meta({ description: 'Exchange to filter contract by.' })
          .exactOptional(),
      }),
    )
    .output(ForecastMarketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractRules: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({ description: 'Provide the contract identifier to retrieve rules for.' }),
      }),
    )
    .output(ForecastRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractSchedules: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
      }),
    )
    .output(ForecastSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiDeliveryoptions: t.procedure.output(DeliveryOptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiFyiDisclaimerTypecode: t.procedure
    .input(z.object({ typecode: TypecodesSchema }))
    .output(DisclaimerInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDisclaimerTypecode: t.procedure
    .input(z.object({ typecode: TypecodesSchema }))
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiNotifications: t.procedure
    .input(
      z.object({
        max: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
            examples: [10],
          }),
        include: z
          .any()
          .meta({
            description: 'Include only the specified typecode notifications in the request.',
          })
          .exactOptional(),
        exclude: z
          .any()
          .meta({
            description: 'Include all subscribed notifications except the typecodes passed here.',
          })
          .exactOptional(),
        id: z
          .any()
          .meta({
            description:
              'if more required, notifcationId of last notification should be used to define next batch border',
          })
          .exactOptional(),
      }),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiSettings: t.procedure.output(FyiSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiFyiUnreadnumber: t.procedure
    .output(
      z.object({
        BN: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Returns the number of unread notifications.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAlertAlertId: t.procedure
    .input(
      z.object({
        alertId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'alert identifier, internally referenced as order id' }),
        type: z.literal('Q').meta({ description: 'queryType' }),
      }),
    )
    .output(AlertDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationAccounts: t.procedure.output(SubAccountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverAccountAllocationModels: t.procedure
    .output(
      z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
            }),
        )
        .meta({
          description:
            'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountMta: t.procedure.output(AlertDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverAccountOrderStatusOrderId: t.procedure
    .input(
      z.object({
        orderId: z
          .string()
          .meta({
            description: 'The IB-assigned order ID of the desired order ticket.',
            examples: ['1799796559'],
          }),
      }),
    )
    .output(z.xor([OrderStatusSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountOrders: t.procedure
    .input(
      z.object({
        filters: z
          .enum([
            'inactive',
            'pending_submit',
            'pre_submitted',
            'submitted',
            'filled',
            'pending_cancel',
            'cancelled',
            'warn_state',
            'sort_by_time',
          ])
          .meta({ examples: ['filled'] })
          .exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    )
    .output(LiveOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountPnlPartitioned: t.procedure
    .output(PnlPartitionedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountSearchSearchPattern: t.procedure
    .input(
      z.object({
        searchPattern: z
          .string()
          .meta({
            description:
              'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
            examples: ['U123'],
          }),
      }),
    )
    .output(DynAccountSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountTrades: t.procedure
    .input(
      z.object({
        days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [3] })
          .exactOptional(),
      }),
    )
    .output(TradesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdAlerts: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Identifier for the unique account to retrieve information from.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummary: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(AccountSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryAvailableFunds: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(AvailableFundsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryBalances: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(SummaryOfAccountBalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMargins: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(SummaryOfAccountMarginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMarketValue: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    )
    .output(SummaryMarketValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccounts: t.procedure.output(UserAccountsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverContractConidAlgos: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({ description: 'Contract identifier for the requested contract of interest.' }),
        algos: z
          .enum(['Adaptive', 'Vwap'])
          .meta({
            description:
              'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
          })
          .exactOptional(),
        addDescription: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .meta({
            description:
              'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          })
          .exactOptional(),
        addParams: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .meta({
            description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
          })
          .exactOptional(),
      }),
    )
    .output(AlgosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfo: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Contract identifier for the requested contract of interest.',
            examples: ['265598'],
          }),
      }),
    )
    .output(ContractInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfoAndRules: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Contract identifier for the requested contract of interest.',
            examples: ['265598'],
          }),
      }),
    )
    .output(
      z.intersection(ContractInfoSchema, z.object({ rules: ContractRulesSchema.exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverCurrencyPairs: t.procedure
    .input(
      z.object({
        currency: z
          .string()
          .meta({
            description: 'Specify the target currency you would like to receive official pairs of.',
            examples: ['USD'],
          }),
      }),
    )
    .output(CurrencyPairsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverExchangerate: t.procedure
    .input(
      z.object({
        target: z
          .string()
          .meta({
            description: 'Specify the quote currency to request data for.',
            examples: ['EUR'],
          }),
        source: z
          .string()
          .meta({
            description: 'Specify the base currency to request data for.',
            examples: ['USD'],
          }),
      }),
    )
    .output(
      z.object({
        rate: z
          .number()
          .meta({ description: 'Returns the exchange rate for the currency pair.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataHistory: t.procedure
    .input(
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [265598] }),
        period: z
          .string()
          .default('1d')
          .meta({ examples: ['6d'] }),
        bar: z
          .string()
          .default('1min')
          .meta({ examples: ['5min'] }),
        exchange: z
          .string()
          .meta({ examples: ['NASDAQ'] })
          .exactOptional(),
        outsideRth: z.boolean().default(false).exactOptional(),
        startTime: UtcDateTimeSchema.exactOptional(),
        direction: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(-1n), z.literal(1n)]))
          .default(-1n)
          .exactOptional(),
        source: z
          .string()
          .default('Last')
          .meta({ examples: ['Midpoint'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        IserverHistoryBidAskResponseSchema,
        IserverHistoryLastResponseSchema,
        IserverHistoryMidpointResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataSnapshot: t.procedure
    .input(
      z.object({
        conids: z
          .string()
          .meta({
            description:
              'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
            examples: ['265598,8314'],
          }),
        fields: MdFieldsSchema.exactOptional(),
      }),
    )
    .output(IserverSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataUnsubscribeall: t.procedure
    .output(
      z
        .object({
          unsubscribed: z
            .boolean()
            .meta({ description: "The sole key 'unsubscribed' will have boolean value true." })
            .exactOptional(),
        })
        .meta({ description: 'Indicates a successful request to unsubscribe all streams.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverScannerParams: t.procedure.output(IserverScannerParamsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverSecdefBondFilters: t.procedure
    .input(
      z.object({
        symbol: z
          .string()
          .meta({ description: 'This should always be set to "BOND"', examples: ['BOND'] }),
        issuerId: z
          .string()
          .meta({
            description:
              'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
            examples: ['e1400715'],
          }),
      }),
    )
    .output(BondFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefInfo: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            examples: ['265598'],
          })
          .exactOptional(),
        sectype: z
          .any()
          .meta({ description: 'Security type of the requested contract of interest.' })
          .exactOptional(),
        month: z
          .any()
          .meta({ description: 'Expiration month for the given derivative.' })
          .exactOptional(),
        exchange: z
          .any()
          .meta({
            description:
              'Designate the exchange you wish to receive information for in relation to the contract.',
          })
          .exactOptional(),
        strike: z
          .any()
          .meta({ description: 'Set the strike price for the requested contract details' })
          .exactOptional(),
        right: z
          .enum(['C', 'P'])
          .meta({
            description:
              'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
          })
          .exactOptional(),
        issuerId: z
          .string()
          .meta({
            description: 'Set the issuerId for the given bond issuer type.',
            examples: ['e1234567'],
          })
          .exactOptional(),
        filters: z
          .any()
          .meta({
            description:
              'comma separted list of additional filters. Applicable when SecTyp is BOND',
          })
          .exactOptional(),
      }),
    )
    .output(SecDefInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefStrikes: t.procedure
    .input(
      z.object({
        conid: z
          .string()
          .meta({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            examples: ['265598'],
          }),
        sectype: z
          .enum(['OPT', 'FOP', 'WAR'])
          .meta({
            description:
              'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          }),
        month: z
          .string()
          .meta({
            description:
              'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
            examples: ['JAN24'],
          }),
        exchange: z
          .string()
          .default('SMART')
          .meta({
            description:
              'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
            examples: ['CME'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        call: z
          .array(z.number().meta({ description: 'strike price' }))
          .meta({
            description:
              'Array containing a series of comma separated values representing potential call strikes for the instrument.',
          })
          .exactOptional(),
        put: z
          .array(z.number().meta({ description: 'strike price' }))
          .meta({
            description:
              'Array containing a series of comma separated values representing potential put strikes for the instrument.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlists: t.procedure
    .input(
      z.object({
        SC: z
          .literal('USER_WATCHLIST')
          .meta({ examples: ['USER_WATCHLIST'] })
          .exactOptional(),
      }),
    )
    .output(WatchlistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccounts: t.procedure
    .output(
      z
        .array(AccountAttributesSchema)
        .meta({ description: 'Array of objects representing accounts in the structure.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioPositionsConid: t.procedure
    .input(
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Conid of the instrument for which positions are requested.',
            examples: [8314],
          }),
      }),
    )
    .output(z.record(z.string(), IndividualPositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioSubaccounts: t.procedure.output(z.array(AccountAttributesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiPortfolioSubaccounts2: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
        nocache: z
          .boolean()
          .default(false)
          .meta({ description: 'Set if request should be made without caching.' })
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
            examples: [2],
          })
          .exactOptional(),
        pageSize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(20n)
          .meta({ description: 'Number of accounts to return per page.', examples: [2] })
          .exactOptional(),
      }),
    )
    .output(Subaccounts2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdAllocation: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ description: 'Account ID whose allocations are requested.' }),
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    )
    .output(PortfolioAllocationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdComboPositions: t.procedure
    .input(
      z.object({
        nocache: z
          .boolean()
          .default(false)
          .meta({ description: 'Set if request should be made without caching.' })
          .exactOptional(),
      }),
    )
    .output(ComboPositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdLedger: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose ledger data is requested.',
            examples: ['DU123456'],
          }),
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    )
    .output(LedgerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdMeta: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose attributes are requested.',
            examples: ['DU123456'],
          }),
      }),
    )
    .output(AccountAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionConid: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose position in the given instrument is requested.',
            examples: ['DU123456'],
          }),
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Conid of the instrument whose position in the account is requested.',
            examples: [265598],
          }),
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    )
    .output(IndividualPositionArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionsPageId: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose positions are requested.',
            examples: ['DU123456'],
          }),
        pageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
            examples: [1],
          }),
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
        sort: z
          .any()
          .meta({
            description:
              'sorting of result positions by specified field. Defaulted to "name" field.',
            examples: ['name'],
          })
          .exactOptional(),
        direction: z
          .any()
          .meta({
            description:
              'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
            examples: ['a'],
          })
          .exactOptional(),
        waitForSecDef: z
          .boolean()
          .meta({
            description:
              'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(IndividualPositionSchema)
        .meta({ description: 'Array of objects reflecting all positions in the given account.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdSummary: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    )
    .output(PortfolioSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolio2AccountIdPositions: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
        direction: z
          .enum(['a', 'd'])
          .default('a')
          .meta({
            description:
              'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
          })
          .exactOptional(),
      }),
    )
    .output(Portfolio2PositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiSsoValidate: t.procedure.output(SsoValidateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiTrsrvAllConids: t.procedure
    .input(
      z.object({
        exchange: z
          .string()
          .meta({
            description: 'Exchange from which derivatives should be retrieved from.',
            examples: ['AMEX'],
          }),
        assetClass: z.any().default('STK').meta({ description: 'asset class' }).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The ticker symbol of the contract.' })
            .exactOptional(),
          conid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The contract identifier of the returned contract.' })
            .exactOptional(),
          exchange: z
            .string()
            .meta({ description: 'The primary exchange of the returned contract.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvFutures: t.procedure
    .input(
      z.object({
        symbols: z
          .string()
          .meta({
            description:
              'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
            examples: ['ES,MES'],
          }),
        exchange: z
          .string()
          .meta({ description: 'Primary listing exchange for the Future.', examples: ['CME'] })
          .exactOptional(),
      }),
    )
    .output(FeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdef: t.procedure
    .input(
      z.object({
        conids: z
          .string()
          .meta({
            description: 'A comma separated series of contract IDs.',
            examples: ['265598,8314'],
          }),
      }),
    )
    .output(TrsrvSecDefResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdefSchedule: t.procedure
    .input(
      z.object({
        assetClass: z
          .enum(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS'])
          .meta({
            description:
              'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          }),
        symbol: z
          .string()
          .meta({ description: 'Specify the symbol for your contract.', examples: ['AAPL'] }),
        exchange: z
          .string()
          .meta({
            description: 'Specify the primary exchange of your contract.',
            examples: ['NASDAQ'],
          })
          .exactOptional(),
        exchangeFilter: z
          .string()
          .meta({
            description: 'Specify all exchanges you want to retrieve data from.',
            examples: ['AMEX,NASDAQ,NYSE'],
          })
          .exactOptional(),
      }),
    )
    .output(TradingScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvStocks: t.procedure
    .input(
      z.object({
        symbols: z
          .string()
          .meta({
            description:
              'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
            examples: ['AAPL,IBKR'],
          }),
      }),
    )
    .output(StocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiWs: t.procedure
    .input(
      z.object({
        bearer_token: z
          .string()
          .meta({
            examples: [
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
            ],
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({ examples: ['a1b2c3d4'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDeliveryoptionsEmail: t.procedure
    .input(
      z.object({
        enabled: z
          .any()
          .meta({
            description:
              'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          }),
      }),
    )
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiNotificationsNotificationId: t.procedure
    .input(
      z.object({
        notificationId: z
          .any()
          .meta({
            description:
              'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          }),
      }),
    )
    .output(NotificationReadAcknowledgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiFyiDeliveryoptionsDeviceId: t.procedure
    .input(
      z.object({
        deviceId: z
          .any()
          .meta({
            description:
              "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdAlertAlertId: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['U1234567'] }),
        alertId: z
          .string()
          .meta({
            description:
              'order_id returned from the original alert creation, or from the list of available alerts.',
            examples: ['9876543210'],
          }),
        body: z.object({}),
      }),
    )
    .output(AlertDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
