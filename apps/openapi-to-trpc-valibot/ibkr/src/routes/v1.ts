import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [540608] }),
        ),
      }),
    )
    .output(ModelPresetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaFaPresetSave: t.procedure
    .input(ModelPresetsResponseSchema)
    .output(
      v.partial(
        v.object({
          error: v.pipe(v.string(), v.description('Report the behavior when attempting to save.')),
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
          ),
          subscriptionStatus: v.pipe(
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
            v.description('Describes if the model is in polling mode.'),
          ),
          success: v.pipe(
            v.boolean(),
            v.description('Signifies that the request was successfully submitted.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaIsFullMaster: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          isFullMaster: v.pipe(
            v.boolean(),
            v.description('True if the authenticated advisor is a full master account.'),
          ),
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [398899] }),
          ),
          subscriptionStatus: v.pipe(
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
            v.description('Describes if the model is in polling mode.'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelAccountsDetails: t.procedure
    .input(
      v.partial(
        v.object({
          calcPnls: v.pipe(v.boolean(), v.description('Determine if Profit and Loss values')),
          model: v.pipe(v.string(), v.description('Request model to pull account details from.')),
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540608] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          accountInfoList: v.pipe(
            v.array(
              v.partial(
                v.object({
                  account: v.pipe(v.string(), v.description('Account identifier.')),
                  accountImbalance: v.pipe(
                    v.string(),
                    v.description("Account's imbalance from the target allocation."),
                  ),
                  alias: v.pipe(v.string(), v.description('Account alias.')),
                  baseCcyAccount: v.pipe(
                    v.string(),
                    v.description('Base currency of the account.'),
                  ),
                  costBasis: v.pipe(v.string(), v.description('Cost basis.')),
                  exchangeRate: v.pipe(
                    v.number(),
                    v.description(
                      'Exchange rate of the account base currency to the model base currency.',
                    ),
                  ),
                  nlv: v.pipe(
                    v.string(),
                    v.description('The net liquidation value of the instrument.'),
                  ),
                  numInstrumentsOutsideRange: v.pipe(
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
                      'The number of instruments held by the account outside of the alloted range from the presets.',
                    ),
                  ),
                  unrealizedPnL: v.pipe(
                    v.string(),
                    v.description(
                      'The unrealized profit and loss of the model within the account.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Collection of accounts held in the model.'),
          ),
          baseCcyMaster: v.pipe(v.string(), v.description('Base currency of the model.')),
          model: v.pipe(v.string(), v.description('Model retrieving accounts from.')),
          reqID: v.pipe(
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
            v.description('Unique identifier for the request.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelCashAnalyzer: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
      }),
    )
    .output(CashAnalyzerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivest: t.procedure
    .input(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
          ),
          model: v.pipe(v.string(), v.description('Define the model to invest accounts into.')),
          accountList: v.pipe(
            v.array(
              v.partial(
                v.object({
                  account: v.pipe(v.string(), v.description('Account identifier to invest.')),
                  amtToInvest: v.pipe(
                    v.number(),
                    v.description('Amount of cash to invest in the model from the account.'),
                  ),
                }),
              ),
            ),
            v.description('Collection of accounts to invest in a model.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          reqID: v.pipe(
            v.string(),
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: ['540607'] }),
          ),
          subscriptionStatus: v.pipe(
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
            v.description('Describes if the model is in polling mode.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivestPositions: t.procedure
    .input(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
          ),
          model: v.pipe(v.string(), v.description('Define the model to retrieve accounts from.')),
          subscriptionStatus: v.pipe(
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
            v.description('Describes if the model is in polling mode.'),
          ),
        }),
      ),
    )
    .output(GetInvestedAccountsSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelList: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [540608] }),
        ),
      }),
    )
    .output(ModelListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelPositions: t.procedure
    .input(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540609] }),
          ),
          model: v.pipe(
            v.string(),
            v.description('Name of your model.'),
            v.metadata({ examples: ['Sample-Model'] }),
          ),
          sortField: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
            ),
          ),
          sortDirection: v.pipe(
            v.picklist(['ASC', 'DESC']),
            v.description(
              'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
            ),
          ),
          limit: v.pipe(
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
            v.description('Maximum number of positions to return.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    )
    .output(ModelPositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToExistingTargets: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of the model to rebalance.'),
          v.metadata({ examples: ['Sample-Model'] }),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            ),
          ),
        ),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToNewTargets: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398896] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of the model to rebalance.'),
          v.metadata({ examples: ['Sample-Model'] }),
        ),
        positionTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(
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
                  v.description('Contract identifier for the instrument to target.'),
                  v.metadata({ examples: [1715006] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description(
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                locked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Full replacement list of position targets for the model.'),
        ),
        cashTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                ccy: v.pipe(
                  v.string(),
                  v.description('Currency code of the cash target (ISO 4217).'),
                  v.metadata({ examples: ['USD'] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description(
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                locked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Full replacement list of currency cash targets for the model.'),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            ),
          ),
        ),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToSpecificTargets: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of the model to rebalance.'),
          v.metadata({ examples: ['MODEL-API-DEMO'] }),
        ),
        positionTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(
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
                  v.description('Contract identifier for the instrument to target.'),
                  v.metadata({ examples: [268084] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description(
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                locked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          ),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
      }),
    )
    .output(RebalanceAllocationPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSave: t.procedure
    .input(
      v.object({
        cashTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                ccy: v.pipe(
                  v.string(),
                  v.description('Currency code to hold positions.'),
                  v.metadata({ examples: ['USD'] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description('Percentage of model to distribute to the given currency.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
            ),
          ),
          v.description('Array target cash objects'),
        ),
        desc: v.pipe(
          v.string(),
          v.description('Personal description of model to read in IBKR GUI elements.'),
        ),
        isStatic: v.pipe(
          v.boolean(),
          v.description(
            'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of your model.'),
          v.metadata({ examples: ['Sample-Model'] }),
        ),
        positionTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(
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
                  v.description('Contract identifier, conid, to designate which security to hold.'),
                  v.metadata({ examples: [265598] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description('Percentage of model to distribute to the given currency.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
            ),
          ),
          v.description('List containing all contracts to hold in the model.'),
        ),
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [540607] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540607] }),
          ),
          success: v.pipe(
            v.boolean(),
            v.description('Signifies that the request was successfully submitted.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSubmitTransfers: t.procedure
    .input(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
          ),
          fpOrderId: v.pipe(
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
              'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
            ),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540608] }),
          ),
          success: v.pipe(
            v.boolean(),
            v.description('Signifies that the request was successfully submitted.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSummary: t.procedure
    .input(
      v.partial(
        v.object({
          reqID: v.pipe(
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
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540609] }),
          ),
          model: v.pipe(
            v.string(),
            v.description('Name of your model.'),
            v.metadata({ examples: ['Sample-Model'] }),
          ),
        }),
      ),
    )
    .output(ModelSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelTwsInvestDivest: t.procedure
    .input(
      v.object({
        reqID: v.pipe(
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
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398889] }),
        ),
        account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
            ),
            v.metadata({ examples: ['DU12349'] }),
          ),
        ),
        accountList: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
            ),
            v.metadata({ examples: [['DU12349', 'DU12350', 'DU12351']] }),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
            ),
            v.metadata({ examples: ['Group1'] }),
          ),
        ),
        modelList: v.pipe(
          v.array(
            v.partial(
              v.object({
                investCurrency: v.pipe(
                  v.string(),
                  v.description('Currency (ISO 4217) of the invest/divest amount.'),
                  v.metadata({ examples: ['USD'] }),
                ),
                amtToInvest: v.pipe(
                  v.number(),
                  v.description(
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  ),
                  v.metadata({ examples: [1000] }),
                ),
                model: v.pipe(
                  v.string(),
                  v.description('Destination model for the invest/divest instruction.'),
                  v.metadata({ examples: ['MODEL-API-DEMO'] }),
                ),
              }),
            ),
          ),
          v.description('List of invest/divest instructions, one per model destination.'),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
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
      v.object({
        typecode: TypecodesSchema,
        enabled: v.optional(
          v.pipe(v.boolean(), v.description('the notification should be enabled or disabled.')),
        ),
      }),
    )
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccount: t.procedure
    .input(
      v.partial(
        v.object({
          acctId: v.pipe(
            v.string(),
            v.description('Identifier for the unique account to retrieve information from.'),
            v.metadata({ examples: ['U1234567'] }),
          ),
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
          ),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
        prev_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
            ),
            v.metadata({ examples: ['Group_0_NetLiq'] }),
          ),
        ),
        accounts: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The accountId of a given sub-account.'),
                v.metadata({ examples: ['U1234567'] }),
              ),
              amount: v.optional(
                v.pipe(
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
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  ),
                  v.metadata({ examples: [10] }),
                ),
              ),
            }),
          ),
          v.description(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        ),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
          ),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
        accounts: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The accountId of a given sub-account.'),
                v.metadata({ examples: ['U1234567'] }),
              ),
              amount: v.optional(
                v.pipe(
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
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  ),
                  v.metadata({ examples: [10] }),
                ),
              ),
            }),
          ),
          v.description(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        ),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupDelete: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of an existing allocation group.'),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupSingle: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of an existing allocation group.'),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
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
      v.partial(
        v.object({
          success: v.pipe(
            v.boolean(),
            v.description('Signifies that the request was successfully submitted.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlert: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })),
        orderId: v.optional(
          v.pipe(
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
            v.description('optional; used in case of modification and represent Alert Id'),
          ),
        ),
        alertName: v.pipe(v.string(), v.description('Alert name.')),
        alertMessage: v.pipe(v.string(), v.description('Alert message which will be sent')),
        alertRepeatable: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description(
            "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
          ),
        ),
        email: v.optional(
          v.pipe(v.string(), v.description('Email address you want to send email alerts to')),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
            ),
          ),
        ),
        iTWSOrdersOnly: v.optional(
          v.pipe(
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
              'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
            ),
          ),
        ),
        outsideRth: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description(
            'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
          ),
        ),
        sendMessage: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description('allow (1) or disallow (0) alerts to trigger email messages'),
          ),
        ),
        showPopup: v.optional(
          v.pipe(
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
            v.description('allow (1) or disallow (0) alerts to trigger TWS Pop-up messages'),
          ),
        ),
        tif: v.pipe(v.picklist(['GTC', 'GTD']), v.description('Time in Force duration of alert.')),
        conditions: v.pipe(
          v.array(
            v.object({
              conidex: v.pipe(
                v.string(),
                v.description('Concatenation of conid and exchange. Formatted as "conid@exchange"'),
                v.metadata({ examples: ['265598@SMART'] }),
              ),
              logicBind: v.pipe(
                v.optional(v.picklist(['a', 'o', 'n']), 'a'),
                v.description(
                  'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
                ),
              ),
              operator: v.pipe(
                v.picklist(['>=', '<=', '>', '<', '==']),
                v.description(
                  'Indicates whether the trigger should be above or below the given value.',
                ),
              ),
              timeZone: v.optional(
                v.pipe(v.string(), v.description('Only needed for some MTA alert condition.')),
              ),
              triggerMethod: v.pipe(
                v.string(),
                v.description('Pass the string representation of zero, "0"'),
              ),
              type: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.union([
                    v.literal(1n),
                    v.literal(3n),
                    v.literal(4n),
                    v.literal(5n),
                    v.literal(6n),
                    v.literal(7n),
                    v.literal(8n),
                    v.literal(9n),
                  ]),
                ),
                v.description(
                  'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
                ),
              ),
              value: v.pipe(
                v.optional(v.string(), '*'),
                v.description('Trigger value based on Type.'),
              ),
            }),
          ),
          v.description('Container for all conditions applied for an alert to trigger.'),
        ),
      }),
    )
    .output(AlertCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlertActivate: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })),
        alertId: v.pipe(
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
          v.description('The alert Identifier'),
        ),
        alertActive: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(1n), v.literal(0n)]),
          ),
          v.description('Set whether or not the alert should be active (1) or inactive (0).'),
        ),
      }),
    )
    .output(AlertActivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
        acctId: v.optional(
          v.pipe(v.string(), v.description('Receiving account of the order ticket.')),
        ),
        conid: v.pipe(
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
          v.description('IB contract ID of the instrument.'),
        ),
        conidex: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contract ID and routing destination together in format 123456@EXCHANGE.',
            ),
          ),
        ),
        secType: v.optional(v.pipe(v.string(), v.description('IB asset class identifier.'))),
        cOID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
            ),
          ),
        ),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
            ),
          ),
        ),
        listingExchange: v.optional(
          v.pipe(v.string(), v.description('The listing exchange of the instrument.')),
        ),
        isSingleGroup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that all orders in the containing array are to be treated as an OCA group.',
            ),
          ),
        ),
        outsideRTH: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Instructs IB to permit the order to execute outside of regular trading hours.',
            ),
          ),
        ),
        allOrNone: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Instructs IB to execute the order  entirely or not execute at all.'),
          ),
        ),
        auxPrice: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Additional price value used in certain order types, such as stop orders.',
            ),
          ),
        ),
        ticker: v.optional(v.pipe(v.string(), v.description('Ticker symbol of the instrument.'))),
        trailingAmt: v.optional(
          v.pipe(v.number(), v.description('Offset used with Trailing orders.')),
        ),
        trailingType: v.optional(
          v.pipe(
            v.picklist(['amt', '%']),
            v.description('Specifies the type of trailing used with a Trailing order.'),
          ),
        ),
        referrer: v.optional(
          v.pipe(v.string(), v.description('IB internal identifier for order entry UI element.')),
        ),
        cashQty: v.optional(
          v.pipe(v.number(), v.description('Quantity of currency used with cash quantity orders.')),
        ),
        useAdaptive: v.optional(
          v.pipe(v.boolean(), v.description('Instructs IB to apply the Price Management Algo.')),
        ),
        isCcyConv: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
            ),
          ),
        ),
        orderType: v.pipe(v.string(), v.description('IB order type identifier.')),
        price: v.optional(
          v.pipe(v.number(), v.description('Price of the order ticket, where applicable.')),
        ),
        side: v.pipe(v.picklist(['BUY', 'SELL']), v.description('Side of the order ticket.')),
        tif: v.pipe(
          v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
          v.description('Time in force of the order ticket.'),
        ),
        quantity: v.pipe(
          v.number(),
          v.description('Quantity of the order ticket in units of the instrument.'),
        ),
        strategy: v.optional(
          v.pipe(v.string(), v.description('The name of an execution algorithm.')),
        ),
        strategyParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                PLACEHOLDER: v.pipe(
                  v.string(),
                  v.description(
                    'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
                  ),
                ),
              }),
            ),
            v.description('Parameters governing the selected algorithm, if applicable.'),
          ),
        ),
        extOperator: v.optional(
          v.pipe(v.string(), v.description('ExtOperator is used to identify external operator')),
        ),
        manualIndicator: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
            ),
          ),
        ),
        taxOptimizerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifies set of tax lots selected, for gains and losses management.'),
          ),
        ),
        jsonPayload: v.optional(
          v.partial(
            v.object({
              allocation_profile: v.pipe(
                v.partial(
                  v.object({
                    alloc_type: v.pipe(
                      v.picklist(['SHARE', 'CASH']),
                      v.description(
                        'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
                      ),
                    ),
                    allocations: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            account: v.pipe(
                              v.string(),
                              v.description('Account to allocate trades to.'),
                            ),
                            amount: v.pipe(
                              v.number(),
                              v.description(
                                'Allocation to the given account based on the alloc_type.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'List of accounts to allocate a trade and the affiliated quantity.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'The assigned contents for how the order should be allocated amongst subaccount(s).',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.union([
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
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
        extOperator: v.optional(v.string()),
        manualIndicator: v.optional(v.boolean()),
        manualCancelTime: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1799796559'] }))),
      }),
    )
    .output(v.union([OrderCancelSuccessSchema, OrderSubmitErrorSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrders: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
        orders: v.optional(
          v.pipe(
            v.array(SingleOrderSubmissionRequestSchema),
            v.description(
              'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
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
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
        orders: v.optional(
          v.pipe(
            v.array(SingleOrderSubmissionRequestSchema),
            v.description(
              'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
            ),
          ),
        ),
      }),
    )
    .output(OrderPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountModelCodeOrders: t.procedure
    .input(
      v.object({
        modelCode: v.pipe(v.string(), v.metadata({ examples: ['Sample-Model'] })),
        orders: v.pipe(
          v.array(
            v.partial(
              v.object({
                acctId: v.pipe(
                  v.string(),
                  v.description('Sub-account identifier the order applies to under the model.'),
                  v.metadata({ examples: ['DU12345'] }),
                ),
                conid: v.pipe(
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
                  v.description('Contract identifier for the instrument to trade.'),
                  v.metadata({ examples: [265598] }),
                ),
                conidex: v.pipe(
                  v.string(),
                  v.description(
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  ),
                  v.metadata({ examples: ['265598@SMART'] }),
                ),
                secType: v.pipe(
                  v.string(),
                  v.description('Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).'),
                  v.metadata({ examples: ['STK'] }),
                ),
                cOID: v.pipe(
                  v.string(),
                  v.description(
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  ),
                  v.metadata({ examples: ['my-model-order-001'] }),
                ),
                parentId: v.pipe(
                  v.string(),
                  v.description(
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                  ),
                ),
                orderType: v.pipe(
                  v.picklist(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT']),
                  v.description('Order type.'),
                  v.metadata({ examples: ['MKT'] }),
                ),
                listingExchange: v.pipe(
                  v.string(),
                  v.description('Preferred listing exchange for the instrument.'),
                  v.metadata({ examples: ['SMART'] }),
                ),
                isSingleGroup: v.pipe(
                  v.boolean(),
                  v.description('True to submit the order set as a single OCA group.'),
                ),
                outsideRTH: v.pipe(
                  v.boolean(),
                  v.description(
                    'True to allow the order to execute outside regular trading hours.',
                  ),
                ),
                price: v.pipe(
                  v.number(),
                  v.description('Limit price. Required for `LMT` and `STOP_LIMIT` order types.'),
                ),
                auxPrice: v.pipe(
                  v.number(),
                  v.description(
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                  ),
                ),
                side: v.pipe(
                  v.picklist(['BUY', 'SELL']),
                  v.description('Order side.'),
                  v.metadata({ examples: ['BUY'] }),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('Instrument ticker symbol.'),
                  v.metadata({ examples: ['AAPL'] }),
                ),
                tif: v.pipe(
                  v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
                  v.description('Time in force for the order.'),
                  v.metadata({ examples: ['DAY'] }),
                ),
                trailingAmt: v.pipe(
                  v.number(),
                  v.description('Trailing amount for `TRAIL` / `TRAILLMT` order types.'),
                ),
                trailingType: v.pipe(
                  v.picklist(['amt', '%']),
                  v.description('Trailing amount type.'),
                ),
                referrer: v.pipe(
                  v.string(),
                  v.description('Optional referrer identifier used for internal tracking.'),
                  v.metadata({ examples: ['ModelPortfolio'] }),
                ),
                quantity: v.pipe(
                  v.number(),
                  v.description('Share quantity to trade. Mutually exclusive with `cashQty`.'),
                  v.metadata({ examples: [100] }),
                ),
                cashQty: v.pipe(
                  v.number(),
                  v.description(
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                  ),
                ),
                fxQty: v.pipe(
                  v.number(),
                  v.description('FX quantity for currency conversion orders.'),
                ),
                useAdaptive: v.pipe(
                  v.boolean(),
                  v.description('True to route the order using the IB Adaptive algorithm.'),
                ),
                isCcyConv: v.pipe(
                  v.boolean(),
                  v.description('True if the order is a currency conversion order.'),
                ),
                allocationMethod: v.pipe(
                  v.string(),
                  v.description(
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  ),
                  v.metadata({ examples: ['AvailableEquity'] }),
                ),
                strategy: v.pipe(
                  v.string(),
                  v.description('Optional algorithmic execution strategy name.'),
                ),
                strategyParameters: v.pipe(
                  v.object({}),
                  v.description('Parameters passed to the selected algorithmic strategy.'),
                ),
              }),
            ),
          ),
          v.description('Collection of order instructions to submit against the model portfolio.'),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            order_id: v.pipe(
              v.string(),
              v.description('Identifier of the submitted model portfolio order.'),
            ),
            order_status: v.pipe(
              v.string(),
              v.description(
                'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
              ),
            ),
            encrypt_message: v.pipe(
              v.string(),
              v.description('Internal encrypted acknowledgement of the submission.'),
            ),
            id: v.pipe(
              v.string(),
              v.description(
                'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
              ),
            ),
            message: v.pipe(
              v.array(v.string()),
              v.description(
                'Confirmation prompts that must be acknowledged before the order is transmitted.',
              ),
            ),
            isSuspended: v.pipe(
              v.boolean(),
              v.description('True if the order is suspended pending reply confirmation.'),
            ),
          }),
        ),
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
      v.object({
        conid: v.pipe(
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
          v.description('Contract identifier for the interested contract.'),
        ),
        isBuy: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          ),
        ),
        modifyOrder: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Used to find trading rules related to an existing order.'),
        ),
        orderId: v.optional(
          v.pipe(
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
            v.description('Specify the order identifier used for tracking a given order.'),
          ),
        ),
      }),
    )
    .output(ContractRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverDynaccount: t.procedure
    .input(
      v.object({
        acctId: v.pipe(
          v.string(),
          v.description('The account ID that should be set for future requests.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    )
    .output(SetAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverMarketdataUnsubscribe: t.procedure
    .input(
      v.partial(
        v.object({
          conid: v.pipe(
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
              'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
            ),
            v.metadata({ examples: [265598] }),
          ),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            success: v.pipe(
              v.boolean(),
              v.description("The sole key 'success' will have boolean value true."),
            ),
          }),
        ),
        v.description('Acknowledges a successful request.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverNotification: t.procedure
    .input(
      v.partial(
        v.object({
          orderId: v.pipe(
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
              'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
            ),
            v.metadata({ examples: [987654321] }),
          ),
          reqId: v.pipe(
            v.string(),
            v.description(
              'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
          text: v.pipe(
            v.string(),
            v.description(
              'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
            ),
            v.metadata({ examples: ['Yes'] }),
          ),
        }),
      ),
    )
    .output(v.pipe(v.string(), v.description('Confirms successful reply to the server prompt.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppress: t.procedure
    .input(
      v.partial(
        v.object({
          messageIds: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
                ),
              ),
            ),
            v.description('Array of order reply messageId identifier strings to be suppressed.'),
          ),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            status: v.pipe(
              v.string(),
              v.description(
                'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
              ),
            ),
          }),
        ),
        v.description('Confirms successful reply to the server prompt.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppressReset: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            status: v.pipe(
              v.string(),
              v.description(
                'Confirms the successful removal of suppression. Always returns "Submitted".',
              ),
            ),
          }),
        ),
        v.description('Confirms successful removal of suppression.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverReplyReplyId: t.procedure
    .input(
      v.object({
        replyId: v.pipe(
          v.string(),
          v.metadata({ examples: ['99097238-9824-4830-84ef-46979aa22593'] }),
        ),
        confirmed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Value of true answers the question in the affirmative and proceeds with order submission.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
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
      v.object({
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            ),
            v.metadata({ examples: ['AAPL'] }),
          ),
        ),
        secType: v.optional(v.picklist(['STK', 'IND', 'BOND']), 'STK'),
        name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            ),
          ),
        ),
        more: v.optional(v.boolean()),
        fund: v.optional(v.pipe(v.boolean(), v.description('fund search'))),
        fundFamilyConidEx: v.optional(v.string()),
        pattern: v.optional(v.pipe(v.boolean(), v.description('pattern search'))),
        referrer: v.optional(v.string()),
      }),
    )
    .output(SecdefSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverSecdefSearch: t.procedure
    .input(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description(
            'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
          ),
          v.metadata({ examples: ['AAPL'] }),
        ),
        secType: v.pipe(
          v.optional(v.picklist(['STK', 'IND', 'BOND']), 'STK'),
          v.description(
            'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            ),
          ),
        ),
        more: v.optional(v.boolean()),
        fund: v.optional(v.pipe(v.boolean(), v.description('fund search'))),
        fundFamilyConidEx: v.optional(v.string()),
        pattern: v.optional(v.pipe(v.boolean(), v.description('pattern search'))),
        referrer: v.optional(v.string()),
      }),
    )
    .output(SecdefSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlist: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })) }))
    .output(SingleWatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverWatchlist: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Arbitrary human-readable name to be displayed in TWS and Client Portal.'),
        ),
        rows: v.pipe(
          v.pipe(
            v.array(
              v.partial(v.object({ C: v.pipe(v.string(), v.description('Conid as string.')) })),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'Array of JSON objects corresponding to watchlist rows, one per instruments.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The submitted watchlist ID.')),
          hash: v.pipe(v.string(), v.description("IB's internal hash of the submitted watchlist.")),
          name: v.pipe(v.string(), v.description('The submitted human-readable watchlist name.')),
          readOnly: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
            ),
          ),
          instruments: v.pipe(
            v.pipe(v.array(v.any()), v.maxLength(0)),
            v.description(
              'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverWatchlist: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })) }))
    .output(WatchlistDeleteSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiLogout: t.procedure
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.boolean(),
            v.description('Confirms that the logout action was performed successfully.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthAccessToken: t.procedure
    .output(
      v.partial(
        v.object({
          is_true: v.pipe(
            v.boolean(),
            v.description('Indicates whether the authorizing username is paper or not.'),
          ),
          oauth_token: v.pipe(
            v.string(),
            v.description(
              'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
            ),
          ),
          oauth_token_secret: v.pipe(
            v.string(),
            v.description('OAuth token secret value. Base64-encoded string.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthLiveSessionToken: t.procedure
    .output(
      v.partial(
        v.object({
          diffie_hellman_challenge: v.pipe(
            v.string(),
            v.description(
              'Diffie-Hellman challenge value used to compute live session token locally by client.',
            ),
          ),
          live_session_token_signature: v.pipe(
            v.string(),
            v.description(
              'Signature value used to validate successful client-side computation of live session token.',
            ),
          ),
          live_session_token_expiration: v.pipe(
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
              'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthRequestToken: t.procedure
    .output(
      v.partial(
        v.object({
          oauth_token: v.pipe(
            v.string(),
            v.description('Temporary OAuth access token. 20 character hex value.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllocation: t.procedure
    .input(
      v.object({
        acctIds: v.array(
          v.pipe(
            v.string(),
            v.description('Include each account ID as a string to receive data for.'),
            v.metadata({ examples: ['DU123456'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL']),
          v.description(
            'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          ),
        ),
        currency: v.pipe(
          v.optional(v.string(), 'USD'),
          v.description(
            'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
            ),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Model portfolio name to use for the allocation calculation.'),
          ),
        ),
      }),
    )
    .output(AllocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllperiods: t.procedure
    .input(
      v.partial(
        v.object({
          param: v.pipe(
            v.string(),
            v.description('only one account. If defined, accounts passed in request body ignored'),
          ),
          acctIds: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['["DU123456"]'] }))),
            v.description(
              'An array of strings containing each account identifier to retrieve performance details for.',
            ),
          ),
        }),
      ),
    )
    .output(DetailedContractInformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaPerformance: t.procedure
    .input(
      v.object({
        acctIds: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'An array of strings containing each account identifier to retrieve performance details for.',
            ),
          ),
        ),
        period: v.pipe(
          v.optional(v.picklist(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD']), '12M'),
          v.description(
            'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
          ),
        ),
      }),
    )
    .output(PerformanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaTransactions: t.procedure
    .input(
      v.object({
        acctIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Include each account ID as a string to receive data for.'),
              v.metadata({ examples: ['DU123456'] }),
            ),
          ),
        ),
        conids: v.optional(
          v.array(
            v.pipe(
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
                'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
              ),
              v.metadata({ examples: [265598] }),
            ),
          ),
        ),
        currency: v.pipe(
          v.optional(v.string(), 'USD'),
          v.description('Define the currency to display price amounts with.'),
        ),
        days: v.pipe(
          v.optional(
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
            90n,
          ),
          v.description('Specify the number of days to receive transaction data for.'),
        ),
      }),
    )
    .output(TransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPortfolioAccountIdPositionsInvalidate: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose cached portfolio positions will be discarded.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description('Indicates success or failure of request to discard cached positions.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiTickle: t.procedure.output(TickleResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiAceswsAccountIdSignaturesAndOwners: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('The account identifier to receive information for'),
        ),
      }),
    )
    .output(SignatureAndOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiContractTradingSchedule: t.procedure
    .input(
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve the trading schedule for.'),
        ),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
            ),
          ),
        ),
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
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve the information for.'),
        ),
      }),
    )
    .output(ForecastDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractMarket: t.procedure
    .input(
      v.object({
        underlyingConid: v.pipe(
          v.string(),
          v.description('Underlying event index contract identifier.'),
        ),
        exchange: v.optional(v.pipe(v.string(), v.description('Exchange to filter contract by.'))),
      }),
    )
    .output(ForecastMarketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractRules: t.procedure
    .input(
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve rules for.'),
        ),
      }),
    )
    .output(ForecastRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractSchedules: t.procedure
    .input(
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve the trading schedule for.'),
        ),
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
    .input(v.object({ typecode: TypecodesSchema }))
    .output(DisclaimerInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDisclaimerTypecode: t.procedure
    .input(v.object({ typecode: TypecodesSchema }))
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiNotifications: t.procedure
    .input(
      v.object({
        max: v.pipe(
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
            'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
          ),
          v.metadata({ examples: [10] }),
        ),
        include: v.optional(
          v.pipe(
            v.any(),
            v.description('Include only the specified typecode notifications in the request.'),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.any(),
            v.description('Include all subscribed notifications except the typecodes passed here.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'if more required, notifcationId of last notification should be used to define next batch border',
            ),
          ),
        ),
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
      v.partial(
        v.object({
          BN: v.pipe(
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
            v.description('Returns the number of unread notifications.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAlertAlertId: t.procedure
    .input(
      v.object({
        alertId: v.pipe(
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
          v.description('alert identifier, internally referenced as order id'),
        ),
        type: v.pipe(v.literal('Q'), v.description('queryType')),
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
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
            ),
          ),
        ),
        v.description(
          'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountMta: t.procedure.output(AlertDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverAccountOrderStatusOrderId: t.procedure
    .input(
      v.object({
        orderId: v.pipe(
          v.string(),
          v.description('The IB-assigned order ID of the desired order ticket.'),
          v.metadata({ examples: ['1799796559'] }),
        ),
      }),
    )
    .output(v.union([OrderStatusSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountOrders: t.procedure
    .input(
      v.partial(
        v.object({
          filters: v.pipe(
            v.picklist([
              'inactive',
              'pending_submit',
              'pre_submitted',
              'submitted',
              'filled',
              'pending_cancel',
              'cancelled',
              'warn_state',
              'sort_by_time',
            ]),
            v.metadata({ examples: ['filled'] }),
          ),
          force: v.boolean(),
        }),
      ),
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
      v.object({
        searchPattern: v.pipe(
          v.string(),
          v.description(
            'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
          ),
          v.metadata({ examples: ['U123'] }),
        ),
      }),
    )
    .output(DynAccountSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountTrades: t.procedure
    .input(
      v.partial(
        v.object({
          days: v.pipe(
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
            v.metadata({ examples: [3] }),
          ),
        }),
      ),
    )
    .output(TradesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdAlerts: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Identifier for the unique account to retrieve information from.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummary: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    )
    .output(AccountSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryAvailableFunds: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    )
    .output(AvailableFundsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryBalances: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    )
    .output(SummaryOfAccountBalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMargins: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    )
    .output(SummaryOfAccountMarginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMarketValue: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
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
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Contract identifier for the requested contract of interest.'),
        ),
        algos: v.optional(
          v.pipe(
            v.picklist(['Adaptive', 'Vwap']),
            v.description(
              'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
            ),
          ),
        ),
        addDescription: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            0n,
          ),
          v.description(
            'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          ),
        ),
        addParams: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            0n,
          ),
          v.description('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
        ),
      }),
    )
    .output(AlgosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfo: t.procedure
    .input(
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Contract identifier for the requested contract of interest.'),
          v.metadata({ examples: ['265598'] }),
        ),
      }),
    )
    .output(ContractInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfoAndRules: t.procedure
    .input(
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Contract identifier for the requested contract of interest.'),
          v.metadata({ examples: ['265598'] }),
        ),
      }),
    )
    .output(v.intersect([ContractInfoSchema, v.partial(v.object({ rules: ContractRulesSchema }))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverCurrencyPairs: t.procedure
    .input(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description('Specify the target currency you would like to receive official pairs of.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    )
    .output(CurrencyPairsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverExchangerate: t.procedure
    .input(
      v.object({
        target: v.pipe(
          v.string(),
          v.description('Specify the quote currency to request data for.'),
          v.metadata({ examples: ['EUR'] }),
        ),
        source: v.pipe(
          v.string(),
          v.description('Specify the base currency to request data for.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          rate: v.pipe(
            v.number(),
            v.description('Returns the exchange rate for the currency pair.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataHistory: t.procedure
    .input(
      v.object({
        conid: v.pipe(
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
          v.metadata({ examples: [265598] }),
        ),
        period: v.pipe(v.optional(v.string(), '1d'), v.metadata({ examples: ['6d'] })),
        bar: v.pipe(v.optional(v.string(), '1min'), v.metadata({ examples: ['5min'] })),
        exchange: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NASDAQ'] }))),
        outsideRth: v.optional(v.boolean(), false),
        startTime: v.optional(UtcDateTimeSchema),
        direction: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(-1n), v.literal(1n)]),
          ),
          -1n,
        ),
        source: v.pipe(v.optional(v.string(), 'Last'), v.metadata({ examples: ['Midpoint'] })),
      }),
    )
    .output(
      v.union([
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
      v.object({
        conids: v.pipe(
          v.string(),
          v.description(
            'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
          ),
          v.metadata({ examples: ['265598,8314'] }),
        ),
        fields: v.optional(MdFieldsSchema),
      }),
    )
    .output(IserverSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataUnsubscribeall: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            unsubscribed: v.pipe(
              v.boolean(),
              v.description("The sole key 'unsubscribed' will have boolean value true."),
            ),
          }),
        ),
        v.description('Indicates a successful request to unsubscribe all streams.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverScannerParams: t.procedure.output(IserverScannerParamsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverSecdefBondFilters: t.procedure
    .input(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('This should always be set to "BOND"'),
          v.metadata({ examples: ['BOND'] }),
        ),
        issuerId: v.pipe(
          v.string(),
          v.description(
            'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
          ),
          v.metadata({ examples: ['e1400715'] }),
        ),
      }),
    )
    .output(BondFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefInfo: t.procedure
    .input(
      v.partial(
        v.object({
          conid: v.pipe(
            v.string(),
            v.description(
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            ),
            v.metadata({ examples: ['265598'] }),
          ),
          sectype: v.pipe(
            v.any(),
            v.description('Security type of the requested contract of interest.'),
          ),
          month: v.pipe(v.any(), v.description('Expiration month for the given derivative.')),
          exchange: v.pipe(
            v.any(),
            v.description(
              'Designate the exchange you wish to receive information for in relation to the contract.',
            ),
          ),
          strike: v.pipe(
            v.any(),
            v.description('Set the strike price for the requested contract details'),
          ),
          right: v.pipe(
            v.picklist(['C', 'P']),
            v.description(
              'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
            ),
          ),
          issuerId: v.pipe(
            v.string(),
            v.description('Set the issuerId for the given bond issuer type.'),
            v.metadata({ examples: ['e1234567'] }),
          ),
          filters: v.pipe(
            v.any(),
            v.description(
              'comma separted list of additional filters. Applicable when SecTyp is BOND',
            ),
          ),
        }),
      ),
    )
    .output(SecDefInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefStrikes: t.procedure
    .input(
      v.object({
        conid: v.pipe(
          v.string(),
          v.description(
            'Contract identifier of the underlying. May also pass the final derivative conid directly.',
          ),
          v.metadata({ examples: ['265598'] }),
        ),
        sectype: v.pipe(
          v.picklist(['OPT', 'FOP', 'WAR']),
          v.description(
            'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          ),
        ),
        month: v.pipe(
          v.string(),
          v.description(
            'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
          ),
          v.metadata({ examples: ['JAN24'] }),
        ),
        exchange: v.pipe(
          v.optional(v.string(), 'SMART'),
          v.description(
            'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
          ),
          v.metadata({ examples: ['CME'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          call: v.pipe(
            v.array(v.pipe(v.number(), v.description('strike price'))),
            v.description(
              'Array containing a series of comma separated values representing potential call strikes for the instrument.',
            ),
          ),
          put: v.pipe(
            v.array(v.pipe(v.number(), v.description('strike price'))),
            v.description(
              'Array containing a series of comma separated values representing potential put strikes for the instrument.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlists: t.procedure
    .input(
      v.partial(
        v.object({
          SC: v.pipe(v.literal('USER_WATCHLIST'), v.metadata({ examples: ['USER_WATCHLIST'] })),
        }),
      ),
    )
    .output(WatchlistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccounts: t.procedure
    .output(
      v.pipe(
        v.array(AccountAttributesSchema),
        v.description('Array of objects representing accounts in the structure.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioPositionsConid: t.procedure
    .input(
      v.object({
        conid: v.pipe(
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
          v.description('Conid of the instrument for which positions are requested.'),
          v.metadata({ examples: [8314] }),
        ),
      }),
    )
    .output(v.record(v.string(), IndividualPositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioSubaccounts: t.procedure.output(v.array(AccountAttributesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiPortfolioSubaccounts2: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('accountId'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        nocache: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Set if request should be made without caching.'),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            20n,
          ),
          v.description('Number of accounts to return per page.'),
          v.metadata({ examples: [2] }),
        ),
      }),
    )
    .output(Subaccounts2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdAllocation: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.description('Account ID whose allocations are requested.')),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
      }),
    )
    .output(PortfolioAllocationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdComboPositions: t.procedure
    .input(
      v.object({
        nocache: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Set if request should be made without caching.'),
        ),
      }),
    )
    .output(ComboPositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdLedger: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose ledger data is requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
      }),
    )
    .output(LedgerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdMeta: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose attributes are requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    )
    .output(AccountAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionConid: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose position in the given instrument is requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        conid: v.pipe(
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
          v.description('Conid of the instrument whose position in the account is requested.'),
          v.metadata({ examples: [265598] }),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
      }),
    )
    .output(IndividualPositionArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionsPageId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose positions are requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        pageId: v.pipe(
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
            'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
          ),
          v.metadata({ examples: [1] }),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'sorting of result positions by specified field. Defaulted to "name" field.',
            ),
            v.metadata({ examples: ['name'] }),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
            ),
            v.metadata({ examples: ['a'] }),
          ),
        ),
        waitForSecDef: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(IndividualPositionSchema),
        v.description('Array of objects reflecting all positions in the given account.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdSummary: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('accountId'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
      }),
    )
    .output(PortfolioSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolio2AccountIdPositions: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('accountId'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['a', 'd']), 'a'),
          v.description(
            'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
          ),
        ),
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
      v.object({
        exchange: v.pipe(
          v.string(),
          v.description('Exchange from which derivatives should be retrieved from.'),
          v.metadata({ examples: ['AMEX'] }),
        ),
        assetClass: v.pipe(v.optional(v.any(), 'STK'), v.description('asset class')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            ticker: v.pipe(v.string(), v.description('The ticker symbol of the contract.')),
            conid: v.pipe(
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
              v.description('The contract identifier of the returned contract.'),
            ),
            exchange: v.pipe(
              v.string(),
              v.description('The primary exchange of the returned contract.'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvFutures: t.procedure
    .input(
      v.object({
        symbols: v.pipe(
          v.string(),
          v.description(
            'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
          ),
          v.metadata({ examples: ['ES,MES'] }),
        ),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.description('Primary listing exchange for the Future.'),
            v.metadata({ examples: ['CME'] }),
          ),
        ),
      }),
    )
    .output(FeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdef: t.procedure
    .input(
      v.object({
        conids: v.pipe(
          v.string(),
          v.description('A comma separated series of contract IDs.'),
          v.metadata({ examples: ['265598,8314'] }),
        ),
      }),
    )
    .output(TrsrvSecDefResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdefSchedule: t.procedure
    .input(
      v.object({
        assetClass: v.pipe(
          v.picklist(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS']),
          v.description(
            'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          ),
        ),
        symbol: v.pipe(
          v.string(),
          v.description('Specify the symbol for your contract.'),
          v.metadata({ examples: ['AAPL'] }),
        ),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.description('Specify the primary exchange of your contract.'),
            v.metadata({ examples: ['NASDAQ'] }),
          ),
        ),
        exchangeFilter: v.optional(
          v.pipe(
            v.string(),
            v.description('Specify all exchanges you want to retrieve data from.'),
            v.metadata({ examples: ['AMEX,NASDAQ,NYSE'] }),
          ),
        ),
      }),
    )
    .output(TradingScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvStocks: t.procedure
    .input(
      v.object({
        symbols: v.pipe(
          v.string(),
          v.description(
            'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
          ),
          v.metadata({ examples: ['AAPL,IBKR'] }),
        ),
      }),
    )
    .output(StocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiWs: t.procedure
    .input(
      v.partial(
        v.object({
          bearer_token: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
              ],
            }),
          ),
          oauth_token: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDeliveryoptionsEmail: t.procedure
    .input(
      v.object({
        enabled: v.pipe(
          v.any(),
          v.description(
            'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          ),
        ),
      }),
    )
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiNotificationsNotificationId: t.procedure
    .input(
      v.object({
        notificationId: v.pipe(
          v.any(),
          v.description(
            'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          ),
        ),
      }),
    )
    .output(NotificationReadAcknowledgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiFyiDeliveryoptionsDeviceId: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(
          v.any(),
          v.description(
            "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdAlertAlertId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })),
        alertId: v.pipe(
          v.string(),
          v.description(
            'order_id returned from the original alert creation, or from the list of available alerts.',
          ),
          v.metadata({ examples: ['9876543210'] }),
        ),
        body: v.object({}),
      }),
    )
    .output(AlertDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
