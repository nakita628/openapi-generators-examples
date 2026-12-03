import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFaxHistoryExportFilenameFilename = os.getFaxHistoryExportFilenameFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy =
  os.getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxPrice = os.postFaxPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxReceipts = os.getFaxReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxReceipts = os.postFaxReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFaxReceiptsRead = os.putFaxReceiptsRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxReceiptsMessageId = os.getFaxReceiptsMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxSend = os.postFaxSend.handler(async ({ input }) => { throw new Error('Not implemented') })
