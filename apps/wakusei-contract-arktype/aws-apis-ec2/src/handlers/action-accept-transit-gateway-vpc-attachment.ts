import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptTransitGatewayVpcAttachment =
  os.getActionAcceptTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAcceptTransitGatewayVpcAttachment =
  os.postActionAcceptTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
