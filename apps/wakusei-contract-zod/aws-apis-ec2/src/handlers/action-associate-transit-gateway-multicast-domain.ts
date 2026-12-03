import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateTransitGatewayMulticastDomain =
  os.getActionAssociateTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateTransitGatewayMulticastDomain =
  os.postActionAssociateTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
