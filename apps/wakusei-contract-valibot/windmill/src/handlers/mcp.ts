import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMcpWWorkspaceListTools = os.getMcpWWorkspaceListTools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMcpGatewayOauthServerClientClientId =
  os.getMcpGatewayOauthServerClientClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMcpOauthDiscover = os.postMcpOauthDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMcpOauthStart = os.getMcpOauthStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMcpOauthCallback = os.getMcpOauthCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
