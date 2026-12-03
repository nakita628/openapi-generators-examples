import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChannel = os.postChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelInfo = os.postChannelInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelDelete = os.postChannelDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelSubscriberAdd = os.postChannelSubscriberAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelSubscriberRemove = os.postChannelSubscriberRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelSubscriberRemoveAll = os.postChannelSubscriberRemoveAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelMessagesync = os.postChannelMessagesync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelMaxMessageSeq = os.getChannelMaxMessageSeq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelLastMessage = os.getChannelLastMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelBlacklistAdd = os.postChannelBlacklistAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelBlacklistSet = os.postChannelBlacklistSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelBlacklistRemove = os.postChannelBlacklistRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelBlacklistRemoveAll = os.postChannelBlacklistRemoveAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelWhitelistAdd = os.postChannelWhitelistAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelWhitelistSet = os.postChannelWhitelistSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelWhitelistRemove = os.postChannelWhitelistRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelWhitelistRemoveAll = os.postChannelWhitelistRemoveAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelWhitelist = os.getChannelWhitelist.handler(async ({ input }) => { throw new Error('Not implemented') })
