import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['{{orderId}}'] })),
        transactionId: v.string(),
        body: v.pipe(v.array(_2SendPaymentsPublicRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtAffiliations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtAffiliations: t.procedure.input(InsertAffiliationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPvtAffiliationsAffiliationId: t.procedure
    .input(
      v.object({
        affiliationId: v.pipe(
          v.string(),
          v.metadata({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPvtAffiliationsAffiliationId: t.procedure
    .input(
      v.object({
        affiliationId: v.pipe(
          v.string(),
          v.metadata({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
        ),
        configuration: v.pipe(v.array(ConfigurationSchema), v.description('')),
        id: v.string(),
        implementation: v.string(),
        isConfigured: v.boolean(),
        isdelivered: v.boolean(),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtInstallments: t.procedure
    .input(
      v.object({
        'request.value': v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [10] }),
        ),
        'request.salesChannel': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        'request.paymentDetails[0].id': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [2] }),
          ),
        ),
        'request.paymentDetails[0].value': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [10] }),
          ),
        ),
        'request.paymentDetails[0].bin': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [411111] }),
          ),
        ),
      }),
    )
    .output(ValidRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtMerchantsPaymentSystems: t.procedure
    .output(v.array(PaymentSystemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtRules: t.procedure.input(InsertRuleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPvtRulesRuleId: t.procedure.input(v.object({ ruleId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPvtRulesRuleId: t.procedure
    .input(
      v.object({
        ruleId: v.string(),
        antifraud: Antifraud1Schema,
        beginDate: v.string(),
        condition: v.nullable(v.string()),
        connector: ConnectorSchema,
        country: v.nullable(v.string()),
        dateIntervals: v.nullable(v.string()),
        enabled: v.boolean(),
        endDate: v.string(),
        id: v.string(),
        installmentOptions: InstallmentOptionsSchema,
        isDefault: v.nullable(v.string()),
        isSelfAuthorized: v.nullable(v.string()),
        issuer: IssuerSchema,
        multiMerchantList: v.nullable(v.string()),
        name: v.string(),
        paymentSystem: PaymentSystemSchema,
        salesChannels: v.pipe(v.array(SalesChannelSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPvtRulesRuleId: t.procedure.input(v.object({ ruleId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtTransactions: t.procedure
    .input(_1CreateanewtransactionRequestSchema)
    .output(StartTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionId: t.procedure
    .input(v.object({ transactionId: v.string() }))
    .output(TransactionDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAdditionalData: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('Type of data that will be added to the transaction.')),
        ),
        value: v.optional(
          v.pipe(v.string(), v.description('Data to be added to the transaction.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAuthorizationRequest: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        prepareForRecurrency: v.boolean(),
        softDescriptor: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdCancellationRequest: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        minicart: v.pipe(
          v.optional(
            v.partial(
              v.object({
                freight: v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                items: v.array(v.any()),
                tax: v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              }),
            ),
            {},
          ),
          v.description(
            'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
          ),
        ),
        value: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Value of the purchase.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdPayments: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        body: v.pipe(v.array(_2SendPaymentsWithSavedCreditCardRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdPaymentsPaymentId: t.procedure
    .input(v.object({ transactionId: v.string(), paymentId: v.string() }))
    .output(PaymentDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdRefundingRequest: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        minicart: v.pipe(
          v.optional(
            v.partial(
              v.object({
                freight: v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                items: v.array(v.any()),
                tax: v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              }),
            ),
            {},
          ),
          v.description(
            'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
          ),
        ),
        value: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Value of the purchase.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdSettlementRequest: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(SettleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdSettlements: t.procedure
    .input(v.object({ transactionId: v.string() }))
    .output(TransactionSettlementDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
