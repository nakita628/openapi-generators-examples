import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagOpenIDConnectProvider = os.getActionUntagOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUntagOpenIDConnectProvider = os.postActionUntagOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
