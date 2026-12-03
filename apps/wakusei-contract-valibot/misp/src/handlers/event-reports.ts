import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventReportsViewEventReportId = os.getEventReportsViewEventReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventReportsAddEventId = os.postEventReportsAddEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventReportsEditEventReportId = os.postEventReportsEditEventReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventReportsDeleteEventReportId = os.postEventReportsDeleteEventReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventReportsDeleteEventReportIdHardDelete =
  os.postEventReportsDeleteEventReportIdHardDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventReportsRestoreEventReportId = os.postEventReportsRestoreEventReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventReportsIndex = os.getEventReportsIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventReportsImportReportFromUrlEventId =
  os.postEventReportsImportReportFromUrlEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
