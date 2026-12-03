import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CRALoansRegisterRequestSchema,
  CraCheckReportBaseReportGetRequestSchema,
  CraCheckReportBaseReportGetResponseSchema,
  CraCheckReportCashflowInsightsGetRequestSchema,
  CraCheckReportCashflowInsightsGetResponseSchema,
  CraCheckReportCreateRequestSchema,
  CraCheckReportCreateResponseSchema,
  CraCheckReportIncomeInsightsGetRequestSchema,
  CraCheckReportIncomeInsightsGetResponseSchema,
  CraCheckReportLendScoreGetRequestSchema,
  CraCheckReportLendScoreGetResponseSchema,
  CraCheckReportNetworkInsightsGetRequestSchema,
  CraCheckReportNetworkInsightsGetResponseSchema,
  CraCheckReportPDFGetRequestSchema,
  CraCheckReportPartnerInsightsGetRequestSchema,
  CraCheckReportPartnerInsightsGetResponseSchema,
  CraCheckReportVerificationGetRequestSchema,
  CraCheckReportVerificationGetResponseSchema,
  CraCheckReportVerificationPdfGetRequestSchema,
  CraCreditProfileReportGetRequestSchema,
  CraCreditProfileReportGetResponseSchema,
  CraLoanUnregisterResponseSchema,
  CraLoansApplicationsRegisterRequestSchema,
  CraLoansApplicationsRegisterResponseSchema,
  CraLoansRegisterResponseSchema,
  CraLoansUnregisterRequestSchema,
  CraLoansUpdateRequestSchema,
  CraLoansUpdateResponseSchema,
  CraMonitoringInsightsGetRequestSchema,
  CraMonitoringInsightsGetResponseSchema,
  CraMonitoringInsightsSubscribeRequestSchema,
  CraMonitoringInsightsSubscribeResponseSchema,
  CraMonitoringInsightsUnsubscribeRequestSchema,
  CraMonitoringInsightsUnsubscribeResponseSchema,
  CraPartnerInsightsGetRequestSchema,
  CraPartnerInsightsGetResponseSchema,
  CraReportCreateRequestSchema,
  CraReportCreateResponseSchema,
  CraReportGetRequestSchema,
  CraReportGetResponseSchema,
  CraServicingSubscriptionCreateRequestSchema,
  CraServicingSubscriptionCreateResponseSchema,
  CraServicingSubscriptionDeleteRequestSchema,
  CraServicingSubscriptionDeleteResponseSchema,
  CraServicingSubscriptionGetRequestSchema,
  CraServicingSubscriptionGetResponseSchema,
  CraServicingSubscriptionListRequestSchema,
  CraServicingSubscriptionListResponseSchema,
  CraServicingSubscriptionUpdateRequestSchema,
  CraServicingSubscriptionUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const craRouter = t.router({
  postCraMonitoringInsightsSubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(CraMonitoringInsightsSubscribeRequestSchema))
    .output(Schema.toStandardSchemaV1(CraMonitoringInsightsSubscribeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraMonitoringInsightsUnsubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(CraMonitoringInsightsUnsubscribeRequestSchema))
    .output(Schema.toStandardSchemaV1(CraMonitoringInsightsUnsubscribeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraMonitoringInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraMonitoringInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraMonitoringInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraPartnerInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraPartnerInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraPartnerInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportIncomeInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportIncomeInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportIncomeInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportBaseReportGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportBaseReportGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportBaseReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportPdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportPDFGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportPartnerInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportPartnerInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportPartnerInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportCashflowInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportCashflowInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportCashflowInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportLendScoreGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportLendScoreGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportLendScoreGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportNetworkInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportNetworkInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportNetworkInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportVerificationGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportVerificationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCheckReportVerificationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportVerificationPdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCheckReportVerificationPdfGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansApplicationsRegister: t.procedure
    .input(Schema.toStandardSchemaV1(CraLoansApplicationsRegisterRequestSchema))
    .output(Schema.toStandardSchemaV1(CraLoansApplicationsRegisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansRegister: t.procedure
    .input(Schema.toStandardSchemaV1(CRALoansRegisterRequestSchema))
    .output(Schema.toStandardSchemaV1(CraLoansRegisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CraLoansUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(CraLoansUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansUnregister: t.procedure
    .input(Schema.toStandardSchemaV1(CraLoansUnregisterRequestSchema))
    .output(Schema.toStandardSchemaV1(CraLoanUnregisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CraServicingSubscriptionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CraServicingSubscriptionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionDelete: t.procedure
    .input(Schema.toStandardSchemaV1(CraServicingSubscriptionDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(CraServicingSubscriptionDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraServicingSubscriptionGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraServicingSubscriptionGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionList: t.procedure
    .input(Schema.toStandardSchemaV1(CraServicingSubscriptionListRequestSchema))
    .output(Schema.toStandardSchemaV1(CraServicingSubscriptionListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CraServicingSubscriptionUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(CraServicingSubscriptionUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraReportCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CraReportCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CraReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraReportGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraReportGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCreditProfileReportGet: t.procedure
    .input(Schema.toStandardSchemaV1(CraCreditProfileReportGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CraCreditProfileReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
