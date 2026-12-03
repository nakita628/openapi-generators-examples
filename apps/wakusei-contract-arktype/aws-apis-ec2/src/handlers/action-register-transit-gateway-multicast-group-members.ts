import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterTransitGatewayMulticastGroupMembers =
  os.getActionRegisterTransitGatewayMulticastGroupMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRegisterTransitGatewayMulticastGroupMembers =
  os.postActionRegisterTransitGatewayMulticastGroupMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
