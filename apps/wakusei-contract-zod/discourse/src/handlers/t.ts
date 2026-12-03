import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTIdPostsJson = os.getTIdPostsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTIdJson = os.getTIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTIdJson = os.deleteTIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTIdJson = os.putTIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTIdInviteJson = os.postTIdInviteJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTIdInviteGroupJson = os.postTIdInviteGroupJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTIdBookmarkJson = os.putTIdBookmarkJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTIdStatusJson = os.putTIdStatusJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTIdNotificationsJson = os.postTIdNotificationsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTIdChangeTimestampJson = os.putTIdChangeTimestampJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTIdTimerJson = os.postTIdTimerJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTExternalIdExternalIdJson = os.getTExternalIdExternalIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
