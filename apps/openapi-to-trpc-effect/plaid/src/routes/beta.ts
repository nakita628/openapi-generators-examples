import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BetaCashAdvanceIncomeInsightsV1GetRequestSchema,
  BetaCashAdvanceIncomeInsightsV1GetResponseSchema,
  BetaEwaReportV1GetRequestSchema,
  BetaEwaReportV1GetResponseSchema,
  BetaIssuesV1GetRequestSchema,
  BetaIssuesV1GetResponseSchema,
  BetaIssuesV1ListRequestSchema,
  BetaIssuesV1ListResponseSchema,
  BetaIssuesV1MatchRequestSchema,
  BetaIssuesV1MatchResponseSchema,
  BetaIssuesV1SubscribeRequestSchema,
  BetaIssuesV1SubscribeResponseSchema,
  BetaIssuesV1UnsubscribeRequestSchema,
  BetaIssuesV1UnsubscribeResponseSchema,
  BetaPartnerCustomerV1CreateRequestSchema,
  BetaPartnerCustomerV1CreateResponseSchema,
  BetaPartnerCustomerV1EnableRequestSchema,
  BetaPartnerCustomerV1EnableResponseSchema,
  BetaPartnerCustomerV1GetRequestSchema,
  BetaPartnerCustomerV1GetResponseSchema,
  BetaPartnerCustomerV1UpdateRequestSchema,
  BetaPartnerCustomerV1UpdateResponseSchema,
  BetaWebhookEventsListRequestSchema,
  BetaWebhookEventsListResponseSchema,
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
  TransactionsUserInsightsGetRequestSchema,
  TransactionsUserInsightsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const betaRouter = t.router({
  postBetaWebhookEventsList: t.procedure
    .input(Schema.toStandardSchemaV1(BetaWebhookEventsListRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaWebhookEventsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaCreditV1BankEmploymentGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankEmploymentGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditBankEmploymentGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Create: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRulesCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRulesCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1List: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRulesListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRulesListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Remove: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRulesRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRulesRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsUserInsightsV1Get: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsUserInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsUserInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaEwaReportV1Get: t.procedure
    .input(Schema.toStandardSchemaV1(BetaEwaReportV1GetRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaEwaReportV1GetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaCashAdvanceIncomeInsightsV1Get: t.procedure
    .input(Schema.toStandardSchemaV1(BetaCashAdvanceIncomeInsightsV1GetRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaCashAdvanceIncomeInsightsV1GetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Get: t.procedure
    .input(Schema.toStandardSchemaV1(BetaIssuesV1GetRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaIssuesV1GetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1List: t.procedure
    .input(Schema.toStandardSchemaV1(BetaIssuesV1ListRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaIssuesV1ListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Match: t.procedure
    .input(Schema.toStandardSchemaV1(BetaIssuesV1MatchRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaIssuesV1MatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Subscribe: t.procedure
    .input(Schema.toStandardSchemaV1(BetaIssuesV1SubscribeRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaIssuesV1SubscribeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Unsubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(BetaIssuesV1UnsubscribeRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaIssuesV1UnsubscribeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Create: t.procedure
    .input(Schema.toStandardSchemaV1(BetaPartnerCustomerV1CreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaPartnerCustomerV1CreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Get: t.procedure
    .input(Schema.toStandardSchemaV1(BetaPartnerCustomerV1GetRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaPartnerCustomerV1GetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Update: t.procedure
    .input(Schema.toStandardSchemaV1(BetaPartnerCustomerV1UpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaPartnerCustomerV1UpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Enable: t.procedure
    .input(Schema.toStandardSchemaV1(BetaPartnerCustomerV1EnableRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaPartnerCustomerV1EnableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
