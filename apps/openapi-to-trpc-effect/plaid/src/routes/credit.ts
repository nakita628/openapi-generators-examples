import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssetReportFreddieGetRequestSchema,
  AssetReportFreddieGetResponseSchema,
  AssetReportGetResponseSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenCreateResponseSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditAuditCopyTokenRemoveResponseSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  CreditAuditCopyTokenUpdateResponseSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomeGetResponseSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditBankIncomeRefreshResponseSchema,
  CreditBankIncomeWebhookUpdateRequestSchema,
  CreditBankIncomeWebhookUpdateResponseSchema,
  CreditBankStatementsUploadsGetRequestSchema,
  CreditBankStatementsUploadsGetResponseSchema,
  CreditEmploymentGetRequestSchema,
  CreditEmploymentGetResponseSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditFreddieMacReportsGetResponseSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomeGetResponseSchema,
  CreditPayrollIncomeParsingConfigUpdateRequestSchema,
  CreditPayrollIncomeParsingConfigUpdateResponseSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomePrecheckResponseSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditPayrollIncomeRefreshResponseSchema,
  CreditPayrollIncomeRiskSignalsGetRequestSchema,
  CreditPayrollIncomeRiskSignalsGetResponseSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayCreateResponseSchema,
  CreditRelayGetRequestSchema,
  CreditRelayPDFGetRequestSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRefreshResponseSchema,
  CreditRelayRemoveRequestSchema,
  CreditRelayRemoveResponseSchema,
  CreditSessionsGetRequestSchema,
  CreditSessionsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const creditRouter = t.router({
  postCreditAuditCopyTokenUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CreditAuditCopyTokenUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditAuditCopyTokenUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditSessionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditSessionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditSessionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditAuditCopyTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreditAuditCopyTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditAuditCopyTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditAuditCopyTokenRemove: t.procedure
    .input(Schema.toStandardSchemaV1(CreditAuditCopyTokenRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditAuditCopyTokenRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditAssetReportFreddieMacGet: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportFreddieGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportFreddieGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditFreddieMacReportsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditFreddieMacReportsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditFreddieMacReportsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomeGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankIncomeGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditBankIncomeGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomePdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankIncomePDFGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomeRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankIncomeRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditBankIncomeRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomeWebhookUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankIncomeWebhookUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditBankIncomeWebhookUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeParsingConfigUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CreditPayrollIncomeParsingConfigUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditPayrollIncomeParsingConfigUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankStatementsUploadsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankStatementsUploadsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditBankStatementsUploadsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditPayrollIncomeGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditPayrollIncomeGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeRiskSignalsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditPayrollIncomeRiskSignalsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditPayrollIncomeRiskSignalsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomePrecheck: t.procedure
    .input(Schema.toStandardSchemaV1(CreditPayrollIncomePrecheckRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditPayrollIncomePrecheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditEmploymentGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditEmploymentGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditEmploymentGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(CreditPayrollIncomeRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditPayrollIncomeRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreditRelayCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditRelayCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditRelayGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayPdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditRelayPDFGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(CreditRelayRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditRelayRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayRemove: t.procedure
    .input(Schema.toStandardSchemaV1(CreditRelayRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditRelayRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
