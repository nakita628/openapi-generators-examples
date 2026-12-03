import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540608],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelPresetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaFaPresetSave: t.procedure
    .input(Schema.toStandardSchemaV1(ModelPresetsResponseSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'Report the behavior when attempting to save.' }),
          ),
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          subscriptionStatus: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Describes if the model is in polling mode.' }),
          ),
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Signifies that the request was successfully submitted.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaIsFullMaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isFullMaster: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the authenticated advisor is a full master account.',
            }),
          ),
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [398899],
              }),
          ),
          subscriptionStatus: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Describes if the model is in polling mode.',
                jsonSchemaExamples: [1],
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelAccountsDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calcPnls: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Determine if Profit and Loss values' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Request model to pull account details from.' }),
          ),
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540608],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountInfoList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Account identifier.' }),
                ),
                accountImbalance: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Account's imbalance from the target allocation.",
                  }),
                ),
                alias: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Account alias.' }),
                ),
                baseCcyAccount: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Base currency of the account.' }),
                ),
                costBasis: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Cost basis.' }),
                ),
                exchangeRate: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Exchange rate of the account base currency to the model base currency.',
                  }),
                ),
                nlv: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The net liquidation value of the instrument.',
                  }),
                ),
                numInstrumentsOutsideRange: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description:
                        'The number of instruments held by the account outside of the alloted range from the presets.',
                    }),
                ),
                unrealizedPnL: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The unrealized profit and loss of the model within the account.',
                  }),
                ),
              }),
            ).annotate({ description: 'Collection of accounts held in the model.' }),
          ),
          baseCcyMaster: Schema.optionalKey(
            Schema.String.annotate({ description: 'Base currency of the model.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Model retrieving accounts from.' }),
          ),
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unique identifier for the request.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelCashAnalyzer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashAnalyzerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Define the model to invest accounts into.' }),
          ),
          accountList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Account identifier to invest.' }),
                ),
                amtToInvest: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Amount of cash to invest in the model from the account.',
                  }),
                ),
              }),
            ).annotate({ description: 'Collection of accounts to invest in a model.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: ['540607'],
            }),
          ),
          subscriptionStatus: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Describes if the model is in polling mode.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivestPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Define the model to retrieve accounts from.' }),
          ),
          subscriptionStatus: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Describes if the model is in polling mode.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInvestedAccountsSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540608],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540609],
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of your model.',
              jsonSchemaExamples: ['Sample-Model'],
            }),
          ),
          sortField: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
            }),
          ),
          sortDirection: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description:
                'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Maximum number of positions to return.',
                jsonSchemaExamples: [10],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelPositionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToExistingTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RebalanceSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToNewTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398896],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to target.',
                    jsonSchemaExamples: [1715006],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({ description: 'Full replacement list of position targets for the model.' }),
          cashTargets: Schema.Array(
            Schema.Struct({
              ccy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code of the cash target (ISO 4217).',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({
            description: 'Full replacement list of currency cash targets for the model.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RebalanceSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToSpecificTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['MODEL-API-DEMO'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to target.',
                    jsonSchemaExamples: [268084],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RebalanceAllocationPreviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cashTargets: Schema.Array(
            Schema.Struct({
              ccy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code to hold positions.',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Percentage of model to distribute to the given currency.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({ description: 'Array target cash objects' }),
          desc: Schema.String.annotate({
            description: 'Personal description of model to read in IBKR GUI elements.',
          }),
          isStatic: Schema.Boolean.annotate({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
          model: Schema.String.annotate({
            description: 'Name of your model.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier, conid, to designate which security to hold.',
                    jsonSchemaExamples: [265598],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Percentage of model to distribute to the given currency.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({ description: 'List containing all contracts to hold in the model.' }),
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540607],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540607],
              }),
          ),
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Signifies that the request was successfully submitted.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSubmitTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          fpOrderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540608],
              }),
          ),
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Signifies that the request was successfully submitted.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540609],
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of your model.',
              jsonSchemaExamples: ['Sample-Model'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelSummaryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelTwsInvestDivest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398889],
            }),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
              jsonSchemaExamples: ['DU12349'],
            }),
          ),
          accountList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
              jsonSchemaExamples: [['DU12349', 'DU12350', 'DU12351']],
            }),
          ),
          group: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
              jsonSchemaExamples: ['Group1'],
            }),
          ),
          modelList: Schema.Array(
            Schema.Struct({
              investCurrency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency (ISO 4217) of the invest/divest amount.',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              amtToInvest: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  jsonSchemaExamples: [1000],
                }),
              ),
              model: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Destination model for the invest/divest instruction.',
                  jsonSchemaExamples: ['MODEL-API-DEMO'],
                }),
              ),
            }),
          ).annotate({
            description: 'List of invest/divest instructions, one per model destination.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TwsInvestDivestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFyiDeliveryoptionsDevice: t.procedure
    .input(Schema.toStandardSchemaV1(FyiEnableDeviceOptionSchema))
    .output(Schema.toStandardSchemaV1(FyiVTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFyiSettingsTypecode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typecode: TypecodesSchema,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'the notification should be enabled or disabled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FyiVTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the unique account to retrieve information from.',
              jsonSchemaExamples: ['U1234567'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationGroup: t.procedure
    .output(Schema.toStandardSchemaV1(AllocationGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
          prev_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
              jsonSchemaExamples: ['Group_0_NetLiq'],
            }),
          ),
          accounts: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The accountId of a given sub-account.',
                jsonSchemaExamples: ['U1234567'],
              }),
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total distribution value for each sub-account for user-defined allocation methods.',
                    jsonSchemaExamples: [10],
                  }),
              ),
            }),
          ).annotate({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
          default_method: AllocationMethodSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
          accounts: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The accountId of a given sub-account.',
                jsonSchemaExamples: ['U1234567'],
              }),
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total distribution value for each sub-account for user-defined allocation methods.',
                    jsonSchemaExamples: [10],
                  }),
              ),
            }),
          ).annotate({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
          default_method: AllocationMethodSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of an existing allocation group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupSingle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of an existing allocation group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocationGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationPresets: t.procedure
    .output(Schema.toStandardSchemaV1(PresetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationPresets: t.procedure
    .input(Schema.toStandardSchemaV1(PresetsSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Signifies that the request was successfully submitted.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'optional; used in case of modification and represent Alert Id',
              }),
          ),
          alertName: Schema.String.annotate({ description: 'Alert name.' }),
          alertMessage: Schema.String.annotate({ description: 'Alert message which will be sent' }),
          alertRepeatable: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({
              description:
                "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
            }),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email address you want to send email alerts to',
            }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
            }),
          ),
          iTWSOrdersOnly: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
              }),
          ),
          outsideRth: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({
              description:
                'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
            }),
          sendMessage: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
              .annotate({
                description: 'allow (1) or disallow (0) alerts to trigger email messages',
              }),
          ),
          showPopup: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'allow (1) or disallow (0) alerts to trigger TWS Pop-up messages',
              }),
          ),
          tif: Schema.Literals(['GTC', 'GTD']).annotate({
            description: 'Time in Force duration of alert.',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              conidex: Schema.String.annotate({
                description: 'Concatenation of conid and exchange. Formatted as "conid@exchange"',
                jsonSchemaExamples: ['265598@SMART'],
              }),
              logicBind: Schema.Literals(['a', 'o', 'n'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('a')))
                .annotate({
                  description:
                    'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
                }),
              operator: Schema.Literals(['>=', '<=', '>', '<', '==']).annotate({
                description:
                  'Indicates whether the trigger should be above or below the given value.',
              }),
              timeZone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Only needed for some MTA alert condition.',
                }),
              ),
              triggerMethod: Schema.String.annotate({
                description: 'Pass the string representation of zero, "0"',
              }),
              type: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([1n, 3n, 4n, 5n, 6n, 7n, 8n, 9n])))
                .annotate({
                  description:
                    'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
                }),
              value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))).annotate({
                description: 'Trigger value based on Type.',
              }),
            }),
          ).annotate({
            description: 'Container for all conditions applied for an alert to trigger.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlertActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }),
          alertId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The alert Identifier' }),
          alertActive: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1n, 0n])))
            .annotate({
              description: 'Set whether or not the alert should be active (1) or inactive (0).',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertActivationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
          acctId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Receiving account of the order ticket.' }),
          ),
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'IB contract ID of the instrument.' }),
          conidex: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Contract ID and routing destination together in format 123456@EXCHANGE.',
            }),
          ),
          secType: Schema.optionalKey(
            Schema.String.annotate({ description: 'IB asset class identifier.' }),
          ),
          cOID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
            }),
          ),
          parentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
            }),
          ),
          listingExchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'The listing exchange of the instrument.' }),
          ),
          isSingleGroup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that all orders in the containing array are to be treated as an OCA group.',
            }),
          ),
          outsideRTH: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Instructs IB to permit the order to execute outside of regular trading hours.',
            }),
          ),
          allOrNone: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Instructs IB to execute the order  entirely or not execute at all.',
            }),
          ),
          auxPrice: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Additional price value used in certain order types, such as stop orders.',
            }),
          ),
          ticker: Schema.optionalKey(
            Schema.String.annotate({ description: 'Ticker symbol of the instrument.' }),
          ),
          trailingAmt: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Offset used with Trailing orders.' }),
          ),
          trailingType: Schema.optionalKey(
            Schema.Literals(['amt', '%']).annotate({
              description: 'Specifies the type of trailing used with a Trailing order.',
            }),
          ),
          referrer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'IB internal identifier for order entry UI element.',
            }),
          ),
          cashQty: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Quantity of currency used with cash quantity orders.',
            }),
          ),
          useAdaptive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Instructs IB to apply the Price Management Algo.',
            }),
          ),
          isCcyConv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
            }),
          ),
          orderType: Schema.String.annotate({ description: 'IB order type identifier.' }),
          price: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Price of the order ticket, where applicable.' }),
          ),
          side: Schema.Literals(['BUY', 'SELL']).annotate({
            description: 'Side of the order ticket.',
          }),
          tif: Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
            description: 'Time in force of the order ticket.',
          }),
          quantity: Schema.Number.annotate({
            description: 'Quantity of the order ticket in units of the instrument.',
          }),
          strategy: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of an execution algorithm.' }),
          ),
          strategyParameters: Schema.optionalKey(
            Schema.Struct({
              PLACEHOLDER: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
                }),
              ),
            }).annotate({
              description: 'Parameters governing the selected algorithm, if applicable.',
            }),
          ),
          extOperator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ExtOperator is used to identify external operator',
            }),
          ),
          manualIndicator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
            }),
          ),
          taxOptimizerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifies set of tax lots selected, for gains and losses management.',
            }),
          ),
          jsonPayload: Schema.optionalKey(
            Schema.Struct({
              allocation_profile: Schema.optionalKey(
                Schema.Struct({
                  alloc_type: Schema.optionalKey(
                    Schema.Literals(['SHARE', 'CASH']).annotate({
                      description:
                        'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
                    }),
                  ),
                  allocations: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        account: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Account to allocate trades to.' }),
                        ),
                        amount: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Allocation to the given account based on the alloc_type.',
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'List of accounts to allocate a trade and the affiliated quantity.',
                    }),
                  ),
                }).annotate({
                  description:
                    'The assigned contents for how the order should be allocated amongst subaccount(s).',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          OrderSubmitSuccessSchema,
          OrderSubmitErrorSchema,
          OrderReplyMessageSchema,
          AdvancedOrderRejectSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
          extOperator: Schema.optionalKey(Schema.String),
          manualIndicator: Schema.optionalKey(Schema.Boolean),
          manualCancelTime: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([OrderCancelSuccessSchema, OrderSubmitErrorSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orders: Schema.optionalKey(
            Schema.Array(SingleOrderSubmissionRequestSchema).annotate({
              description:
                'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          OrderSubmitSuccessSchema,
          OrderReplyMessageSchema,
          OrderSubmitErrorSchema,
          AdvancedOrderRejectSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrdersWhatif: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orders: Schema.optionalKey(
            Schema.Array(SingleOrderSubmissionRequestSchema).annotate({
              description:
                'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderPreviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountModelCodeOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelCode: Schema.String.annotate({ jsonSchemaExamples: ['Sample-Model'] }),
          orders: Schema.Array(
            Schema.Struct({
              acctId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Sub-account identifier the order applies to under the model.',
                  jsonSchemaExamples: ['DU12345'],
                }),
              ),
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to trade.',
                    jsonSchemaExamples: [265598],
                  }),
              ),
              conidex: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  jsonSchemaExamples: ['265598@SMART'],
                }),
              ),
              secType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
                  jsonSchemaExamples: ['STK'],
                }),
              ),
              cOID: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  jsonSchemaExamples: ['my-model-order-001'],
                }),
              ),
              parentId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                }),
              ),
              orderType: Schema.optionalKey(
                Schema.Literals([
                  'MKT',
                  'LMT',
                  'STP',
                  'STOP_LIMIT',
                  'MIDPRICE',
                  'TRAIL',
                  'TRAILLMT',
                ]).annotate({ description: 'Order type.', jsonSchemaExamples: ['MKT'] }),
              ),
              listingExchange: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Preferred listing exchange for the instrument.',
                  jsonSchemaExamples: ['SMART'],
                }),
              ),
              isSingleGroup: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to submit the order set as a single OCA group.',
                }),
              ),
              outsideRTH: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to allow the order to execute outside regular trading hours.',
                }),
              ),
              price: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
                }),
              ),
              auxPrice: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                }),
              ),
              side: Schema.optionalKey(
                Schema.Literals(['BUY', 'SELL']).annotate({
                  description: 'Order side.',
                  jsonSchemaExamples: ['BUY'],
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Instrument ticker symbol.',
                  jsonSchemaExamples: ['AAPL'],
                }),
              ),
              tif: Schema.optionalKey(
                Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
                  description: 'Time in force for the order.',
                  jsonSchemaExamples: ['DAY'],
                }),
              ),
              trailingAmt: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
                }),
              ),
              trailingType: Schema.optionalKey(
                Schema.Literals(['amt', '%']).annotate({ description: 'Trailing amount type.' }),
              ),
              referrer: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Optional referrer identifier used for internal tracking.',
                  jsonSchemaExamples: ['ModelPortfolio'],
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
                  jsonSchemaExamples: [100],
                }),
              ),
              cashQty: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                }),
              ),
              fxQty: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'FX quantity for currency conversion orders.',
                }),
              ),
              useAdaptive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to route the order using the IB Adaptive algorithm.',
                }),
              ),
              isCcyConv: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if the order is a currency conversion order.',
                }),
              ),
              allocationMethod: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  jsonSchemaExamples: ['AvailableEquity'],
                }),
              ),
              strategy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Optional algorithmic execution strategy name.',
                }),
              ),
              strategyParameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Parameters passed to the selected algorithmic strategy.',
                }),
              ),
            }),
          ).annotate({
            description: 'Collection of order instructions to submit against the model portfolio.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            order_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Identifier of the submitted model portfolio order.',
              }),
            ),
            order_status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
              }),
            ),
            encrypt_message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Internal encrypted acknowledgement of the submission.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
              }),
            ),
            message: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Confirmation prompts that must be acknowledged before the order is transmitted.',
              }),
            ),
            isSuspended: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if the order is suspended pending reply confirmation.',
              }),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAuthSsodhInit: t.procedure
    .input(Schema.toStandardSchemaV1(BrokerageSessionInitRequestSchema))
    .output(Schema.toStandardSchemaV1(BrokerageSessionStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAuthStatus: t.procedure
    .output(Schema.toStandardSchemaV1(BrokerageSessionStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverContractRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contract identifier for the interested contract.' }),
          isBuy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          }),
          modifyOrder: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Used to find trading rules related to an existing order.' }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Specify the order identifier used for tracking a given order.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContractRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverDynaccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctId: Schema.String.annotate({
            description: 'The account ID that should be set for future requests.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverMarketdataUnsubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
                jsonSchemaExamples: [265598],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "The sole key 'success' will have boolean value true.",
            }),
          ),
        }).annotate({ description: 'Acknowledges a successful request.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
                jsonSchemaExamples: [987654321],
              }),
          ),
          reqId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
              jsonSchemaExamples: ['Yes'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Confirms successful reply to the server prompt.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
              }),
            ).annotate({
              description: 'Array of order reply messageId identifier strings to be suppressed.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
            }),
          ),
        }).annotate({ description: 'Confirms successful reply to the server prompt.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppressReset: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Confirms the successful removal of suppression. Always returns "Submitted".',
            }),
          ),
        }).annotate({ description: 'Confirms successful removal of suppression.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverReplyReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replyId: Schema.String.annotate({
            jsonSchemaExamples: ['99097238-9824-4830-84ef-46979aa22593'],
          }),
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Value of true answers the question in the affirmative and proceeds with order submission.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          OrderSubmitSuccessSchema,
          OrderReplyMessageSchema,
          OrderSubmitErrorSchema,
          OrderReplyNotFoundSchema,
          AdvancedOrderRejectSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverScannerRun: t.procedure
    .input(Schema.toStandardSchemaV1(IserverScannerRunRequestSchema))
    .output(Schema.toStandardSchemaV1(IserverScannerRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
              jsonSchemaExamples: ['AAPL'],
            }),
          ),
          secType: Schema.Literals(['STK', 'IND', 'BOND']).pipe(
            Schema.withDecodingDefault(Effect.succeed('STK')),
          ),
          name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            }),
          ),
          more: Schema.optionalKey(Schema.Boolean),
          fund: Schema.optionalKey(Schema.Boolean.annotate({ description: 'fund search' })),
          fundFamilyConidEx: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.Boolean.annotate({ description: 'pattern search' })),
          referrer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecdefSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverSecdefSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            jsonSchemaExamples: ['AAPL'],
          }),
          secType: Schema.Literals(['STK', 'IND', 'BOND'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('STK')))
            .annotate({
              description:
                'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
            }),
          name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            }),
          ),
          more: Schema.optionalKey(Schema.Boolean),
          fund: Schema.optionalKey(Schema.Boolean.annotate({ description: 'fund search' })),
          fundFamilyConidEx: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.Boolean.annotate({ description: 'pattern search' })),
          referrer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecdefSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SingleWatchlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          }),
          name: Schema.String.annotate({
            description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
          }),
          rows: Schema.Array(
            Schema.Struct({
              C: Schema.optionalKey(Schema.String.annotate({ description: 'Conid as string.' })),
            }),
          )
            .check(Schema.isUnique())
            .annotate({
              description:
                'Array of JSON objects corresponding to watchlist rows, one per instruments.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The submitted watchlist ID.' }),
          ),
          hash: Schema.optionalKey(
            Schema.String.annotate({
              description: "IB's internal hash of the submitted watchlist.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The submitted human-readable watchlist name.' }),
          ),
          readOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
            }),
          ),
          instruments: Schema.optionalKey(
            Schema.Array(Schema.Unknown)
              .check(Schema.isMaxLength(0))
              .annotate({
                description:
                  'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistDeleteSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiLogout: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Confirms that the logout action was performed successfully.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthAccessToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_true: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the authorizing username is paper or not.',
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
            }),
          ),
          oauth_token_secret: Schema.optionalKey(
            Schema.String.annotate({
              description: 'OAuth token secret value. Base64-encoded string.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthLiveSessionToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diffie_hellman_challenge: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Diffie-Hellman challenge value used to compute live session token locally by client.',
            }),
          ),
          live_session_token_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Signature value used to validate successful client-side computation of live session token.',
            }),
          ),
          live_session_token_expiration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthRequestToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Temporary OAuth access token. 20 character hex value.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.Array(
            Schema.String.annotate({
              description: 'Include each account ID as a string to receive data for.',
              jsonSchemaExamples: ['DU123456'],
            }),
          ),
          type: Schema.Literals([
            'FINANCIAL_INSTRUMENT',
            'ASSET_CLASS',
            'SECTOR',
            'REGION',
            'COUNTRY',
            'ALL',
          ]).annotate({
            description:
              'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          }),
          currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
            description:
              'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          }),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Model portfolio name to use for the allocation calculation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllperiods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param: Schema.optionalKey(
            Schema.String.annotate({
              description: 'only one account. If defined, accounts passed in request body ignored',
            }),
          ),
          acctIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['["DU123456"]'] })).annotate(
              {
                description:
                  'An array of strings containing each account identifier to retrieve performance details for.',
              },
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DetailedContractInformationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaPerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of strings containing each account identifier to retrieve performance details for.',
            }),
          ),
          period: Schema.Literals(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('12M')))
            .annotate({
              description:
                'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PerformanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Include each account ID as a string to receive data for.',
                jsonSchemaExamples: ['DU123456'],
              }),
            ),
          ),
          conids: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
                  jsonSchemaExamples: [265598],
                }),
            ),
          ),
          currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
            description: 'Define the currency to display price amounts with.',
          }),
          days: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(90n)))
            .annotate({
              description: 'Specify the number of days to receive transaction data for.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPortfolioAccountIdPositionsInvalidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose cached portfolio positions will be discarded.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates success or failure of request to discard cached positions.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiTickle: t.procedure
    .output(Schema.toStandardSchemaV1(TickleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiAceswsAccountIdSignaturesAndOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'The account identifier to receive information for',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureAndOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiContractTradingSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastCategoryTree: t.procedure
    .output(Schema.toStandardSchemaV1(CategoryTreeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the information for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForecastDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractMarket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlyingConid: Schema.String.annotate({
            description: 'Underlying event index contract identifier.',
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'Exchange to filter contract by.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForecastMarketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve rules for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForecastRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForecastSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiDeliveryoptions: t.procedure
    .output(Schema.toStandardSchemaV1(DeliveryOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiDisclaimerTypecode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema })))
    .output(Schema.toStandardSchemaV1(DisclaimerInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDisclaimerTypecode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema })))
    .output(Schema.toStandardSchemaV1(FyiVTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
              jsonSchemaExamples: [10],
            }),
          include: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Include only the specified typecode notifications in the request.',
            }),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Include all subscribed notifications except the typecodes passed here.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'if more required, notifcationId of last notification should be used to define next batch border',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiSettings: t.procedure
    .output(Schema.toStandardSchemaV1(FyiSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiUnreadnumber: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BN: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Returns the number of unread notifications.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAlertAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'alert identifier, internally referenced as order id' }),
          type: Schema.Literal('Q').annotate({ description: 'queryType' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationAccounts: t.procedure
    .output(Schema.toStandardSchemaV1(SubAccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationModels: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({
            description:
              'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
          }),
        ).annotate({
          description:
            'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountMta: t.procedure
    .output(Schema.toStandardSchemaV1(AlertDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountOrderStatusOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({
            description: 'The IB-assigned order ID of the desired order ticket.',
            jsonSchemaExamples: ['1799796559'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([OrderStatusSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Literals([
              'inactive',
              'pending_submit',
              'pre_submitted',
              'submitted',
              'filled',
              'pending_cancel',
              'cancelled',
              'warn_state',
              'sort_by_time',
            ]).annotate({ jsonSchemaExamples: ['filled'] }),
          ),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountPnlPartitioned: t.procedure
    .output(Schema.toStandardSchemaV1(PnlPartitionedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountSearchSearchPattern: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchPattern: Schema.String.annotate({
            description:
              'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
            jsonSchemaExamples: ['U123'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynAccountSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountTrades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [3] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TradesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Identifier for the unique account to retrieve information from.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryAvailableFunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvailableFundsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummaryOfAccountBalancesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMargins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummaryOfAccountMarginResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMarketValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummaryMarketValueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccounts: t.procedure
    .output(Schema.toStandardSchemaV1(UserAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidAlgos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
          }),
          algos: Schema.optionalKey(
            Schema.Literals(['Adaptive', 'Vwap']).annotate({
              description:
                'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
            }),
          ),
          addDescription: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
            }),
          addParams: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlgosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
            jsonSchemaExamples: ['265598'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContractInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfoAndRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
            jsonSchemaExamples: ['265598'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ContractInfoSchema
          const M1 = Schema.Struct({ rules: Schema.optionalKey(ContractRulesSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverCurrencyPairs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.String.annotate({
            description: 'Specify the target currency you would like to receive official pairs of.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyPairsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverExchangerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String.annotate({
            description: 'Specify the quote currency to request data for.',
            jsonSchemaExamples: ['EUR'],
          }),
          source: Schema.String.annotate({
            description: 'Specify the base currency to request data for.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Returns the exchange rate for the currency pair.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [265598] }),
          period: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1d'))).annotate({
            jsonSchemaExamples: ['6d'],
          }),
          bar: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1min'))).annotate({
            jsonSchemaExamples: ['5min'],
          }),
          exchange: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['NASDAQ'] })),
          outsideRth: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          startTime: Schema.optionalKey(UtcDateTimeSchema),
          direction: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([-1n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(-1n))),
          source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Last'))).annotate({
            jsonSchemaExamples: ['Midpoint'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          IserverHistoryBidAskResponseSchema,
          IserverHistoryLastResponseSchema,
          IserverHistoryMidpointResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conids: Schema.String.annotate({
            description:
              'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
            jsonSchemaExamples: ['265598,8314'],
          }),
          fields: Schema.optionalKey(MdFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IserverSnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataUnsubscribeall: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unsubscribed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "The sole key 'unsubscribed' will have boolean value true.",
            }),
          ),
        }).annotate({ description: 'Indicates a successful request to unsubscribe all streams.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverScannerParams: t.procedure
    .output(Schema.toStandardSchemaV1(IserverScannerParamsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefBondFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description: 'This should always be set to "BOND"',
            jsonSchemaExamples: ['BOND'],
          }),
          issuerId: Schema.String.annotate({
            description:
              'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
            jsonSchemaExamples: ['e1400715'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BondFiltersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Contract identifier of the underlying. May also pass the final derivative conid directly.',
              jsonSchemaExamples: ['265598'],
            }),
          ),
          sectype: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Security type of the requested contract of interest.',
            }),
          ),
          month: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Expiration month for the given derivative.' }),
          ),
          exchange: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Designate the exchange you wish to receive information for in relation to the contract.',
            }),
          ),
          strike: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Set the strike price for the requested contract details',
            }),
          ),
          right: Schema.optionalKey(
            Schema.Literals(['C', 'P']).annotate({
              description:
                'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
            }),
          ),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set the issuerId for the given bond issuer type.',
              jsonSchemaExamples: ['e1234567'],
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'comma separted list of additional filters. Applicable when SecTyp is BOND',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecDefInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefStrikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            jsonSchemaExamples: ['265598'],
          }),
          sectype: Schema.Literals(['OPT', 'FOP', 'WAR']).annotate({
            description:
              'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          }),
          month: Schema.String.annotate({
            description:
              'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
            jsonSchemaExamples: ['JAN24'],
          }),
          exchange: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('SMART')),
          ).annotate({
            description:
              'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
            jsonSchemaExamples: ['CME'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call: Schema.optionalKey(
            Schema.Array(Schema.Number.annotate({ description: 'strike price' })).annotate({
              description:
                'Array containing a series of comma separated values representing potential call strikes for the instrument.',
            }),
          ),
          put: Schema.optionalKey(
            Schema.Array(Schema.Number.annotate({ description: 'strike price' })).annotate({
              description:
                'Array containing a series of comma separated values representing potential put strikes for the instrument.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SC: Schema.optionalKey(
            Schema.Literal('USER_WATCHLIST').annotate({ jsonSchemaExamples: ['USER_WATCHLIST'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AccountAttributesSchema).annotate({
          description: 'Array of objects representing accounts in the structure.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioPositionsConid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Conid of the instrument for which positions are requested.',
              jsonSchemaExamples: [8314],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndividualPositionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioSubaccounts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountAttributesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioSubaccounts2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
          nocache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Set if request should be made without caching.',
          }),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
                jsonSchemaExamples: [2],
              }),
          ),
          pageSize: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20n)))
            .annotate({
              description: 'Number of accounts to return per page.',
              jsonSchemaExamples: [2],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Subaccounts2ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdAllocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose allocations are requested.',
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioAllocationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdComboPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nocache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Set if request should be made without caching.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComboPositionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdLedger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose ledger data is requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose attributes are requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionConid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose position in the given instrument is requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Conid of the instrument whose position in the account is requested.',
              jsonSchemaExamples: [265598],
            }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndividualPositionArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionsPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose positions are requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          pageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
              jsonSchemaExamples: [1],
            }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'sorting of result positions by specified field. Defaulted to "name" field.',
              jsonSchemaExamples: ['name'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
              jsonSchemaExamples: ['a'],
            }),
          ),
          waitForSecDef: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(IndividualPositionSchema).annotate({
          description: 'Array of objects reflecting all positions in the given account.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolio2AccountIdPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
          direction: Schema.Literals(['a', 'd'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('a')))
            .annotate({
              description:
                'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Portfolio2PositionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiSsoValidate: t.procedure
    .output(Schema.toStandardSchemaV1(SsoValidateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvAllConids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchange: Schema.String.annotate({
            description: 'Exchange from which derivatives should be retrieved from.',
            jsonSchemaExamples: ['AMEX'],
          }),
          assetClass: Schema.Unknown.pipe(
            Schema.withDecodingDefault(Effect.succeed('STK')),
          ).annotate({ description: 'asset class' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            ticker: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ticker symbol of the contract.' }),
            ),
            conid: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'The contract identifier of the returned contract.' }),
            ),
            exchange: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The primary exchange of the returned contract.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String.annotate({
            description:
              'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
            jsonSchemaExamples: ['ES,MES'],
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Primary listing exchange for the Future.',
              jsonSchemaExamples: ['CME'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeaturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conids: Schema.String.annotate({
            description: 'A comma separated series of contract IDs.',
            jsonSchemaExamples: ['265598,8314'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrsrvSecDefResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdefSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetClass: Schema.Literals([
            'STK',
            'OPT',
            'FUT',
            'CFD',
            'WAR',
            'SWP',
            'FND',
            'BND',
            'ICS',
          ]).annotate({
            description:
              'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          }),
          symbol: Schema.String.annotate({
            description: 'Specify the symbol for your contract.',
            jsonSchemaExamples: ['AAPL'],
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify the primary exchange of your contract.',
              jsonSchemaExamples: ['NASDAQ'],
            }),
          ),
          exchangeFilter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify all exchanges you want to retrieve data from.',
              jsonSchemaExamples: ['AMEX,NASDAQ,NYSE'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TradingScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvStocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String.annotate({
            description:
              'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
            jsonSchemaExamples: ['AAPL,IBKR'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StocksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiWs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
              ],
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDeliveryoptionsEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Unknown.annotate({
            description:
              'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FyiVTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiNotificationsNotificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notificationId: Schema.Unknown.annotate({
            description:
              'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationReadAcknowledgeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiFyiDeliveryoptionsDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Unknown.annotate({
            description:
              "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdAlertAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }),
          alertId: Schema.String.annotate({
            description:
              'order_id returned from the original alert creation, or from the list of available alerts.',
            jsonSchemaExamples: ['9876543210'],
          }),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
