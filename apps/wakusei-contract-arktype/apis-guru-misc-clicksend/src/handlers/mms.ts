import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putMmsCancelAll = os.putMmsCancelAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMmsHistoryExportFilenameFilename = os.getMmsHistoryExportFilenameFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo =
  os.getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMmsPrice = os.postMmsPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMmsReceipts = os.getMmsReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMmsReceiptsRead = os.putMmsReceiptsRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMmsReceiptsMessageId = os.getMmsReceiptsMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMmsSend = os.postMmsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMmsMessageIdCancel = os.putMmsMessageIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
