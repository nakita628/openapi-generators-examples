import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRejectTransitGatewayMulticastDomainAssociations =
  os.getActionRejectTransitGatewayMulticastDomainAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRejectTransitGatewayMulticastDomainAssociations =
  os.postActionRejectTransitGatewayMulticastDomainAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
