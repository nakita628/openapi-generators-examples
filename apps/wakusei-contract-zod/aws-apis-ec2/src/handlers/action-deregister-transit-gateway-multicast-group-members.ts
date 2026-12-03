import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterTransitGatewayMulticastGroupMembers =
  os.getActionDeregisterTransitGatewayMulticastGroupMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeregisterTransitGatewayMulticastGroupMembers =
  os.postActionDeregisterTransitGatewayMulticastGroupMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
