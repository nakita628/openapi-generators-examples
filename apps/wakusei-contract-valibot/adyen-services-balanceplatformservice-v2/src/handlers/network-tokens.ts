import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworkTokensNetworkTokenId = os.getNetworkTokensNetworkTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNetworkTokensNetworkTokenId = os.patchNetworkTokensNetworkTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
