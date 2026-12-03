import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChannels = os.postChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsDelete = os.postChannelsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsRead = os.postChannelsRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeQuery = os.postChannelsTypeQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeId = os.postChannelsTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsTypeId = os.deleteChannelsTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChannelsTypeId = os.patchChannelsTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdCall = os.postChannelsTypeIdCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdEvent = os.postChannelsTypeIdEvent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdFile = os.postChannelsTypeIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsTypeIdFile = os.deleteChannelsTypeIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdHide = os.postChannelsTypeIdHide.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdImage = os.postChannelsTypeIdImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsTypeIdImage = os.deleteChannelsTypeIdImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsTypeIdMessage = os.postChannelsTypeIdMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsTypeIdMessages = os.getChannelsTypeIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsTypeIdQuery = os.postChannelsTypeIdQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdRead = os.postChannelsTypeIdRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdShow = os.postChannelsTypeIdShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTypeIdStopWatching = os.postChannelsTypeIdStopWatching.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsTypeIdTruncate = os.postChannelsTypeIdTruncate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsTypeIdUnread = os.postChannelsTypeIdUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
