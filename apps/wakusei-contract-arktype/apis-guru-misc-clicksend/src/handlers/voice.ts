import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putVoiceCancelAll = os.putVoiceCancelAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVoiceHistoryExportFilenameFilename =
  os.getVoiceHistoryExportFilenameFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVoiceHistoryDateFromDateFromDateToDateTo =
  os.getVoiceHistoryDateFromDateFromDateToDateTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVoiceLang = os.getVoiceLang.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVoicePrice = os.postVoicePrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVoiceReceipts = os.getVoiceReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVoiceReceipts = os.postVoiceReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVoiceReceiptsReadDateBeforeDateBefore =
  os.putVoiceReceiptsReadDateBeforeDateBefore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVoiceReceiptsMessageId = os.getVoiceReceiptsMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVoiceSend = os.postVoiceSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVoiceMessageIdCancel = os.putVoiceMessageIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
