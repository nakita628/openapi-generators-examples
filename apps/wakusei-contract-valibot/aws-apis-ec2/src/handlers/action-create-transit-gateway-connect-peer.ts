import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayConnectPeer =
  os.getActionCreateTransitGatewayConnectPeer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayConnectPeer =
  os.postActionCreateTransitGatewayConnectPeer.handler(async ({ input }) => { throw new Error('Not implemented') })
