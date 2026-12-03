import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        orderId: z.string().meta({ examples: ['{{orderId}}'] }),
        transactionId: z.string(),
        body: z.array(_2SendPaymentsPublicRequestSchema).meta({ description: '' }),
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
      z.object({
        affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPvtAffiliationsAffiliationId: t.procedure
    .input(
      z.object({
        affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
        configuration: z.array(ConfigurationSchema).meta({ description: '' }),
        id: z.string(),
        implementation: z.string(),
        isConfigured: z.boolean(),
        isdelivered: z.boolean(),
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtInstallments: t.procedure
    .input(
      z.object({
        'request.value': z.int32().meta({ examples: [10] }),
        'request.salesChannel': z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        'request.paymentDetails[0].id': z
          .int32()
          .meta({ examples: [2] })
          .exactOptional(),
        'request.paymentDetails[0].value': z
          .int32()
          .meta({ examples: [10] })
          .exactOptional(),
        'request.paymentDetails[0].bin': z
          .int32()
          .meta({ examples: [411111] })
          .exactOptional(),
      }),
    )
    .output(ValidRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtMerchantsPaymentSystems: t.procedure
    .output(z.array(PaymentSystemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtRules: t.procedure.input(InsertRuleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPvtRulesRuleId: t.procedure.input(z.object({ ruleId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPvtRulesRuleId: t.procedure
    .input(
      z.object({
        ruleId: z.string(),
        antifraud: Antifraud1Schema,
        beginDate: z.string(),
        condition: z.string().nullable(),
        connector: ConnectorSchema,
        country: z.string().nullable(),
        dateIntervals: z.string().nullable(),
        enabled: z.boolean(),
        endDate: z.string(),
        id: z.string(),
        installmentOptions: InstallmentOptionsSchema,
        isDefault: z.string().nullable(),
        isSelfAuthorized: z.string().nullable(),
        issuer: IssuerSchema,
        multiMerchantList: z.string().nullable(),
        name: z.string(),
        paymentSystem: PaymentSystemSchema,
        salesChannels: z.array(SalesChannelSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPvtRulesRuleId: t.procedure.input(z.object({ ruleId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtTransactions: t.procedure
    .input(_1CreateanewtransactionRequestSchema)
    .output(StartTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionId: t.procedure
    .input(z.object({ transactionId: z.string() }))
    .output(TransactionDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAdditionalData: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        name: z
          .string()
          .meta({ description: 'Type of data that will be added to the transaction.' })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'Data to be added to the transaction.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAuthorizationRequest: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        prepareForRecurrency: z.boolean(),
        softDescriptor: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdCancellationRequest: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        minicart: z
          .object({
            freight: z.int32().exactOptional(),
            items: z.array(z.any()).exactOptional(),
            tax: z.int32().exactOptional(),
          })
          .default({})
          .meta({
            description:
              'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
          })
          .exactOptional(),
        value: z.int32().meta({ description: 'Value of the purchase.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdPayments: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        body: z.array(_2SendPaymentsWithSavedCreditCardRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdPaymentsPaymentId: t.procedure
    .input(z.object({ transactionId: z.string(), paymentId: z.string() }))
    .output(PaymentDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdRefundingRequest: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        minicart: z
          .object({
            freight: z.int32().exactOptional(),
            items: z.array(z.any()).exactOptional(),
            tax: z.int32().exactOptional(),
          })
          .default({})
          .meta({
            description:
              'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
          })
          .exactOptional(),
        value: z.int32().meta({ description: 'Value of the purchase.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdSettlementRequest: t.procedure
    .input(z.object({ transactionId: z.string(), value: z.int32() }))
    .output(SettleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdSettlements: t.procedure
    .input(z.object({ transactionId: z.string() }))
    .output(TransactionSettlementDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
