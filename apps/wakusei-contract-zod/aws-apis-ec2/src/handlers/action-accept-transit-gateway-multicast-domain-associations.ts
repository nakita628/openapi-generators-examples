import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptTransitGatewayMulticastDomainAssociations =
  os.getActionAcceptTransitGatewayMulticastDomainAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAcceptTransitGatewayMulticastDomainAssociations =
  os.postActionAcceptTransitGatewayMulticastDomainAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
