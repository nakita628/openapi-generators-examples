import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTransitGatewayMulticastDomainAssociations =
  os.getActionGetTransitGatewayMulticastDomainAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetTransitGatewayMulticastDomainAssociations =
  os.postActionGetTransitGatewayMulticastDomainAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
