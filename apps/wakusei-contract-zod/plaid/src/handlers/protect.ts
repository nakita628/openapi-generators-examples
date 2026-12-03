import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProtectUserInsightsGet = os.postProtectUserInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProtectReportCreate = os.postProtectReportCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProtectCashAdvanceDecisionCreate = os.postProtectCashAdvanceDecisionCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProtectCashAdvanceRepaymentCreate =
  os.postProtectCashAdvanceRepaymentCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProtectCashAdvanceFeedbackUpload = os.postProtectCashAdvanceFeedbackUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProtectCompute = os.postProtectCompute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProtectEventSend = os.postProtectEventSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProtectEventGet = os.postProtectEventGet.handler(async ({ input }) => { throw new Error('Not implemented') })
