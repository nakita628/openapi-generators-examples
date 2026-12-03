import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPeers = os.getPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeersId = os.getPeersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPeersId = os.putPeersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePeersId = os.deletePeersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeersIdConfiguration = os.getPeersIdConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPeersIdStore = os.postPeersIdStore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPeersIdStoreStraight = os.postPeersIdStoreStraight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeersIdSystem = os.getPeersIdSystem.handler(async ({ input }) => { throw new Error('Not implemented') })
