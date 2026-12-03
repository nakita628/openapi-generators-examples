import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  Antifraud1Schema,
  ConfigurationSchema,
  ConnectorSchema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  InstallmentOptionsSchema,
  IssuerSchema,
  PaymentDetailsResponseSchema,
  PaymentSystemSchema,
  PaymentSystemsResponseSchema,
  SalesChannelSchema,
  SettleResponseSchema,
  StartTransactionResponseSchema,
  TransactionDetailsResponseSchema,
  TransactionSettlementDetailsSchema,
  ValidRequestSchema,
  _1CreateanewtransactionRequestSchema,
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPubTransactionsTransactionIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['{{orderId}}'] }),
          transactionId: Schema.String,
          body: Schema.Array(_2SendPaymentsPublicRequestSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtAffiliations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtAffiliations: t.procedure
    .input(Schema.toStandardSchemaV1(InsertAffiliationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtAffiliationsAffiliationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliationId: Schema.String.annotate({
            jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPvtAffiliationsAffiliationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliationId: Schema.String.annotate({
            jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
          }),
          configuration: Schema.Array(ConfigurationSchema).annotate({ description: '' }),
          id: Schema.String,
          implementation: Schema.String,
          isConfigured: Schema.Boolean,
          isdelivered: Schema.Boolean,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtInstallments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'request.value': Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [10],
          }),
          'request.salesChannel': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          ),
          'request.paymentDetails[0].id': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [2] }),
          ),
          'request.paymentDetails[0].value': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [10] }),
          ),
          'request.paymentDetails[0].bin': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [411111] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtMerchantsPaymentSystems: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentSystemsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtRules: t.procedure
    .input(Schema.toStandardSchemaV1(InsertRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPvtRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String,
          antifraud: Antifraud1Schema,
          beginDate: Schema.String,
          condition: Schema.NullOr(Schema.String),
          connector: ConnectorSchema,
          country: Schema.NullOr(Schema.String),
          dateIntervals: Schema.NullOr(Schema.String),
          enabled: Schema.Boolean,
          endDate: Schema.String,
          id: Schema.String,
          installmentOptions: InstallmentOptionsSchema,
          isDefault: Schema.NullOr(Schema.String),
          isSelfAuthorized: Schema.NullOr(Schema.String),
          issuer: IssuerSchema,
          multiMerchantList: Schema.NullOr(Schema.String),
          name: Schema.String,
          paymentSystem: PaymentSystemSchema,
          salesChannels: Schema.Array(SalesChannelSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPvtRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(_1CreateanewtransactionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAdditionalData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of data that will be added to the transaction.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Data to be added to the transaction.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAuthorizationRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          prepareForRecurrency: Schema.Boolean,
          softDescriptor: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdCancellationRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          minicart: Schema.Struct({
            freight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            items: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            tax: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          })
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({
              description:
                'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
            }),
          value: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Value of the purchase.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          body: Schema.Array(_2SendPaymentsWithSavedCreditCardRequestSchema).annotate({
            description: '',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transactionId: Schema.String, paymentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdRefundingRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          minicart: Schema.Struct({
            freight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            items: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            tax: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          })
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({
              description:
                'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
            }),
          value: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Value of the purchase.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdSettlementRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          value: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdSettlements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionSettlementDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
