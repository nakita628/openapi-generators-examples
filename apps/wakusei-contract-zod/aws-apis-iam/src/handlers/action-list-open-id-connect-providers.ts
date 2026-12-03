import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListOpenIDConnectProviders = os.getActionListOpenIDConnectProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListOpenIDConnectProviders = os.postActionListOpenIDConnectProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
