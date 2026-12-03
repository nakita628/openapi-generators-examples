import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessages = os.getMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesDownload = os.postMessagesDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesDownloadDownloadUuid = os.getMessagesDownloadDownloadUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagesMsgId = os.getMessagesMsgId.handler(async ({ input }) => { throw new Error('Not implemented') })
