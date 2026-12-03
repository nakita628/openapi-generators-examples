import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetOpenIDConnectProvider = os.getActionGetOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetOpenIDConnectProvider = os.postActionGetOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
