import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSyncTrigger = os.postSyncTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncStart = os.postSyncStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPause = os.postSyncPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncStatus = os.getSyncStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncNameVariantVariant = os.postSyncNameVariantVariant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSyncNameVariantVariant = os.deleteSyncNameVariantVariant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSyncUpdateConnectionFrequency = os.putSyncUpdateConnectionFrequency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
