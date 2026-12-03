import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMediaSync = os.postMediaSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaSyncCurrent = os.getMediaSyncCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaSyncStatusJobId = os.getMediaSyncStatusJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
