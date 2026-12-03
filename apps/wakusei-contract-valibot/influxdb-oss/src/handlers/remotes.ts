import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRemotes = os.getRemotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRemotes = os.postRemotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRemotesRemoteID = os.getRemotesRemoteID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRemotesRemoteID = os.deleteRemotesRemoteID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRemotesRemoteID = os.patchRemotesRemoteID.handler(async ({ input }) => { throw new Error('Not implemented') })
