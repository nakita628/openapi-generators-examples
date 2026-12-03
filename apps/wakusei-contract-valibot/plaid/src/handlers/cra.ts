import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCraMonitoringInsightsSubscribe = os.postCraMonitoringInsightsSubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraMonitoringInsightsUnsubscribe = os.postCraMonitoringInsightsUnsubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraMonitoringInsightsGet = os.postCraMonitoringInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraPartnerInsightsGet = os.postCraPartnerInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportIncomeInsightsGet = os.postCraCheckReportIncomeInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportBaseReportGet = os.postCraCheckReportBaseReportGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportPdfGet = os.postCraCheckReportPdfGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraCheckReportCreate = os.postCraCheckReportCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraCheckReportPartnerInsightsGet = os.postCraCheckReportPartnerInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportCashflowInsightsGet =
  os.postCraCheckReportCashflowInsightsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraCheckReportLendScoreGet = os.postCraCheckReportLendScoreGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportNetworkInsightsGet = os.postCraCheckReportNetworkInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportVerificationGet = os.postCraCheckReportVerificationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraCheckReportVerificationPdfGet = os.postCraCheckReportVerificationPdfGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraLoansApplicationsRegister = os.postCraLoansApplicationsRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraLoansRegister = os.postCraLoansRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraLoansUpdate = os.postCraLoansUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraLoansUnregister = os.postCraLoansUnregister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraServicingSubscriptionCreate = os.postCraServicingSubscriptionCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraServicingSubscriptionDelete = os.postCraServicingSubscriptionDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraServicingSubscriptionGet = os.postCraServicingSubscriptionGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraServicingSubscriptionList = os.postCraServicingSubscriptionList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraServicingSubscriptionUpdate = os.postCraServicingSubscriptionUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCraReportCreate = os.postCraReportCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraReportGet = os.postCraReportGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCraCreditProfileReportGet = os.postCraCreditProfileReportGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
