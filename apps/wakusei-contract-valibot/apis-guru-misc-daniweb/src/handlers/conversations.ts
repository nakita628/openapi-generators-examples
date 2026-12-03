import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConversationsSchedules = os.postConversationsSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsSearches = os.postConversationsSearches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsStatuses = os.getConversationsStatuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsID = os.getConversationsID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsIDMessages = os.getConversationsIDMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsIDMessages = os.postConversationsIDMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsIDSchedules = os.postConversationsIDSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsIDSearches = os.postConversationsIDSearches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsIDStatuses = os.getConversationsIDStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchConversationsIDStatuses = os.patchConversationsIDStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
