import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExportReportingDataEnqueue = os.postExportReportingDataEnqueue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExportReportingDataJobIdentifier = os.getExportReportingDataJobIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExportReportingDataGetDatasets = os.getExportReportingDataGetDatasets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExportContentData = os.postExportContentData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExportContentDataJobIdentifier = os.getExportContentDataJobIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExportCancelJobIdentifier = os.postExportCancelJobIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExportWorkflowsId = os.getExportWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
