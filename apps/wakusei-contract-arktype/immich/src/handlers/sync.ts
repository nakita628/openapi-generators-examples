import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSyncAck = os.getSyncAck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncAck = os.postSyncAck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSyncAck = os.deleteSyncAck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncStream = os.postSyncStream.handler(async ({ input }) => { throw new Error('Not implemented') })
