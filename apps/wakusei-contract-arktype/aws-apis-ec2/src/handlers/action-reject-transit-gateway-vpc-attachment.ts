import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRejectTransitGatewayVpcAttachment =
  os.getActionRejectTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRejectTransitGatewayVpcAttachment =
  os.postActionRejectTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
