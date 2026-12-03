import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayRouteTableAnnouncement =
  os.getActionCreateTransitGatewayRouteTableAnnouncement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayRouteTableAnnouncement =
  os.postActionCreateTransitGatewayRouteTableAnnouncement.handler(async ({ input }) => { throw new Error('Not implemented') })
