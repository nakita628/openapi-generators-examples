import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectPeers = os.getConnectPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnectPeers = os.postConnectPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectPeersConnectPeerId = os.getConnectPeersConnectPeerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConnectPeersConnectPeerId = os.deleteConnectPeersConnectPeerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
