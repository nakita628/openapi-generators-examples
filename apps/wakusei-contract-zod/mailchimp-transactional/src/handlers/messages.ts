import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMessagesSend = os.postMessagesSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesSendTemplate = os.postMessagesSendTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesSendMcTemplate = os.postMessagesSendMcTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagesSearch = os.postMessagesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesSearchTimeSeries = os.postMessagesSearchTimeSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagesInfo = os.postMessagesInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesContent = os.postMessagesContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesParse = os.postMessagesParse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesSendRaw = os.postMessagesSendRaw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesListScheduled = os.postMessagesListScheduled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagesCancelScheduled = os.postMessagesCancelScheduled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagesReschedule = os.postMessagesReschedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesSendSms = os.postMessagesSendSms.handler(async ({ input }) => { throw new Error('Not implemented') })
