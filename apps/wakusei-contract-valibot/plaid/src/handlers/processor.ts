import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProcessorAuthGet = os.postProcessorAuthGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorAccountGet = os.postProcessorAccountGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorInvestmentsHoldingsGet = os.postProcessorInvestmentsHoldingsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorInvestmentsAuthGet = os.postProcessorInvestmentsAuthGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorInvestmentsTransactionsGet =
  os.postProcessorInvestmentsTransactionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorTransactionsGet = os.postProcessorTransactionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorTransactionsSync = os.postProcessorTransactionsSync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorTransactionsRefresh = os.postProcessorTransactionsRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorTransactionsRecurringGet =
  os.postProcessorTransactionsRecurringGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorSignalEvaluate = os.postProcessorSignalEvaluate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorSignalDecisionReport = os.postProcessorSignalDecisionReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorSignalReturnReport = os.postProcessorSignalReturnReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorSignalPrepare = os.postProcessorSignalPrepare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorBankTransferCreate = os.postProcessorBankTransferCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorLiabilitiesGet = os.postProcessorLiabilitiesGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorIdentityGet = os.postProcessorIdentityGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorIdentityMatch = os.postProcessorIdentityMatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorBalanceGet = os.postProcessorBalanceGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorTokenCreate = os.postProcessorTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorTokenPermissionsSet = os.postProcessorTokenPermissionsSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorTokenPermissionsGet = os.postProcessorTokenPermissionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorTokenWebhookUpdate = os.postProcessorTokenWebhookUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorStripeBankAccountTokenCreate =
  os.postProcessorStripeBankAccountTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorApexProcessorTokenCreate =
  os.postProcessorApexProcessorTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
