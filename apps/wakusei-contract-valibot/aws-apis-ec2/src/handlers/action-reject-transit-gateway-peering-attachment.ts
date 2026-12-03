import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRejectTransitGatewayPeeringAttachment =
  os.getActionRejectTransitGatewayPeeringAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRejectTransitGatewayPeeringAttachment =
  os.postActionRejectTransitGatewayPeeringAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
