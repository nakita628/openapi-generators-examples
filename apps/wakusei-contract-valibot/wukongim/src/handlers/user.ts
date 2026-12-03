import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserToken = os.postUserToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserDeviceQuit = os.postUserDeviceQuit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserOnlinestatus = os.postUserOnlinestatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserSystemuids = os.getUserSystemuids.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserSystemuidsAdd = os.postUserSystemuidsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserSystemuidsRemove = os.postUserSystemuidsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserSystemuidsAddToCache = os.postUserSystemuidsAddToCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserSystemuidsRemoveFromCache = os.postUserSystemuidsRemoveFromCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserUpdatePluginNo = os.postUserUpdatePluginNo.handler(async ({ input }) => { throw new Error('Not implemented') })
