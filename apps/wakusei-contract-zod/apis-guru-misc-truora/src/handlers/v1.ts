import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Behavior = os.postV1Behavior.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Checks = os.getV1Checks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Checks = os.postV1Checks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChecksHealth = os.getV1ChecksHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChecksCheckId = os.getV1ChecksCheckId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChecksCheckIdDetails = os.getV1ChecksCheckIdDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ChecksCheckIdPdf = os.getV1ChecksCheckIdPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ChecksCheckIdPdf = os.postV1ChecksCheckIdPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Config = os.getV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Config = os.postV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Config = os.putV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Config = os.deleteV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContinuousChecks = os.getV1ContinuousChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContinuousChecks = os.postV1ContinuousChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContinuousChecksContinuousCheckId =
  os.getV1ContinuousChecksContinuousCheckId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ContinuousChecksContinuousCheckId =
  os.putV1ContinuousChecksContinuousCheckId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContinuousChecksContinuousCheckIdHistory =
  os.getV1ContinuousChecksContinuousCheckIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Hooks = os.getV1Hooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Hooks = os.postV1Hooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1HooksHookId = os.putV1HooksHookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1HooksHookId = os.deleteV1HooksHookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Reports = os.getV1Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Reports = os.postV1Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReportsReportId = os.getV1ReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReportsReportIdUpload = os.postV1ReportsReportIdUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
