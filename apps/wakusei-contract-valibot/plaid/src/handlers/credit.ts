import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCreditAuditCopyTokenUpdate = os.postCreditAuditCopyTokenUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditSessionsGet = os.postCreditSessionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditAuditCopyTokenCreate = os.postCreditAuditCopyTokenCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditAuditCopyTokenRemove = os.postCreditAuditCopyTokenRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditAssetReportFreddieMacGet = os.postCreditAssetReportFreddieMacGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditFreddieMacReportsGet = os.postCreditFreddieMacReportsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditBankIncomeGet = os.postCreditBankIncomeGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditBankIncomePdfGet = os.postCreditBankIncomePdfGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditBankIncomeRefresh = os.postCreditBankIncomeRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditBankIncomeWebhookUpdate = os.postCreditBankIncomeWebhookUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditPayrollIncomeParsingConfigUpdate =
  os.postCreditPayrollIncomeParsingConfigUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditBankStatementsUploadsGet = os.postCreditBankStatementsUploadsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditPayrollIncomeGet = os.postCreditPayrollIncomeGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditPayrollIncomeRiskSignalsGet =
  os.postCreditPayrollIncomeRiskSignalsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditPayrollIncomePrecheck = os.postCreditPayrollIncomePrecheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditEmploymentGet = os.postCreditEmploymentGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditPayrollIncomeRefresh = os.postCreditPayrollIncomeRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditRelayCreate = os.postCreditRelayCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditRelayGet = os.postCreditRelayGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditRelayPdfGet = os.postCreditRelayPdfGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditRelayRefresh = os.postCreditRelayRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditRelayRemove = os.postCreditRelayRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
