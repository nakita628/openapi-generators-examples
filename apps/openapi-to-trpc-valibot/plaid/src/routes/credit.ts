import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(CreditAuditCopyTokenUpdateRequestSchema)
    .output(CreditAuditCopyTokenUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditSessionsGet: t.procedure
    .input(CreditSessionsGetRequestSchema)
    .output(CreditSessionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditAuditCopyTokenCreate: t.procedure
    .input(CreditAuditCopyTokenCreateRequestSchema)
    .output(CreditAuditCopyTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditAuditCopyTokenRemove: t.procedure
    .input(CreditAuditCopyTokenRemoveRequestSchema)
    .output(CreditAuditCopyTokenRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditAssetReportFreddieMacGet: t.procedure
    .input(AssetReportFreddieGetRequestSchema)
    .output(AssetReportFreddieGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditFreddieMacReportsGet: t.procedure
    .input(CreditFreddieMacReportsGetRequestSchema)
    .output(CreditFreddieMacReportsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomeGet: t.procedure
    .input(CreditBankIncomeGetRequestSchema)
    .output(CreditBankIncomeGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomePdfGet: t.procedure
    .input(CreditBankIncomePDFGetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomeRefresh: t.procedure
    .input(CreditBankIncomeRefreshRequestSchema)
    .output(CreditBankIncomeRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankIncomeWebhookUpdate: t.procedure
    .input(CreditBankIncomeWebhookUpdateRequestSchema)
    .output(CreditBankIncomeWebhookUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeParsingConfigUpdate: t.procedure
    .input(CreditPayrollIncomeParsingConfigUpdateRequestSchema)
    .output(CreditPayrollIncomeParsingConfigUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditBankStatementsUploadsGet: t.procedure
    .input(CreditBankStatementsUploadsGetRequestSchema)
    .output(CreditBankStatementsUploadsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeGet: t.procedure
    .input(CreditPayrollIncomeGetRequestSchema)
    .output(CreditPayrollIncomeGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeRiskSignalsGet: t.procedure
    .input(CreditPayrollIncomeRiskSignalsGetRequestSchema)
    .output(CreditPayrollIncomeRiskSignalsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomePrecheck: t.procedure
    .input(CreditPayrollIncomePrecheckRequestSchema)
    .output(CreditPayrollIncomePrecheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditEmploymentGet: t.procedure
    .input(CreditEmploymentGetRequestSchema)
    .output(CreditEmploymentGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditPayrollIncomeRefresh: t.procedure
    .input(CreditPayrollIncomeRefreshRequestSchema)
    .output(CreditPayrollIncomeRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayCreate: t.procedure
    .input(CreditRelayCreateRequestSchema)
    .output(CreditRelayCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayGet: t.procedure
    .input(CreditRelayGetRequestSchema)
    .output(AssetReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayPdfGet: t.procedure.input(CreditRelayPDFGetRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCreditRelayRefresh: t.procedure
    .input(CreditRelayRefreshRequestSchema)
    .output(CreditRelayRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditRelayRemove: t.procedure
    .input(CreditRelayRemoveRequestSchema)
    .output(CreditRelayRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
