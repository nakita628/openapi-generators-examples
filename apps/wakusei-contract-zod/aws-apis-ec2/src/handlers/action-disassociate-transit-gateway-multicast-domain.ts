import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateTransitGatewayMulticastDomain =
  os.getActionDisassociateTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateTransitGatewayMulticastDomain =
  os.postActionDisassociateTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
