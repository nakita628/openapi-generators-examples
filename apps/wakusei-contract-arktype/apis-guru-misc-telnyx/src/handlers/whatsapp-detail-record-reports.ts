import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWhatsappDetailRecordReports = os.getWhatsappDetailRecordReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWhatsappDetailRecordReports = os.postWhatsappDetailRecordReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWhatsappDetailRecordReportsId = os.getWhatsappDetailRecordReportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWhatsappDetailRecordReportsId = os.deleteWhatsappDetailRecordReportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
