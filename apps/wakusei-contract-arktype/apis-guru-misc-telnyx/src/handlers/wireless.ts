import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWirelessDetailRecordsReports = os.getWirelessDetailRecordsReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWirelessDetailRecordsReports = os.postWirelessDetailRecordsReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWirelessDetailRecordsReportsId = os.getWirelessDetailRecordsReportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWirelessDetailRecordsReportsId = os.deleteWirelessDetailRecordsReportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
