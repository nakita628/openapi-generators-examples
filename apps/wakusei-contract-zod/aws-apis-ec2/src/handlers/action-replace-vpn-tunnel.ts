import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReplaceVpnTunnel = os.getActionReplaceVpnTunnel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionReplaceVpnTunnel = os.postActionReplaceVpnTunnel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
