import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuickConnectAuthorize = os.postQuickConnectAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuickConnectConnect = os.getQuickConnectConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuickConnectEnabled = os.getQuickConnectEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuickConnectInitiate = os.postQuickConnectInitiate.handler(async ({ input }) => { throw new Error('Not implemented') })
