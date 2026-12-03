import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportingInsight = os.getReportingInsight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportingInsight = os.postReportingInsight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportingInsightId = os.getReportingInsightId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportingInsightId = os.deleteReportingInsightId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportingInsightId = os.patchReportingInsightId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportingInsightIdRun = os.postReportingInsightIdRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportingInsightPreview = os.postReportingInsightPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportingBoard = os.getReportingBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportingBoard = os.postReportingBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportingBoardDefaultMetricsOverview =
  os.getReportingBoardDefaultMetricsOverview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportingBoardId = os.getReportingBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportingBoardId = os.deleteReportingBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportingBoardId = os.patchReportingBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
