import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayConnectPeer =
  os.getActionDeleteTransitGatewayConnectPeer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTransitGatewayConnectPeer =
  os.postActionDeleteTransitGatewayConnectPeer.handler(async ({ input }) => { throw new Error('Not implemented') })
