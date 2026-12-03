import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTagOpenIDConnectProvider = os.getActionTagOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionTagOpenIDConnectProvider = os.postActionTagOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
