import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuickConnectActivate = os.postQuickConnectActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuickConnectAuthorize = os.postQuickConnectAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuickConnectAvailable = os.postQuickConnectAvailable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuickConnectConnect = os.getQuickConnectConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuickConnectDeauthorize = os.postQuickConnectDeauthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuickConnectInitiate = os.getQuickConnectInitiate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuickConnectStatus = os.getQuickConnectStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
