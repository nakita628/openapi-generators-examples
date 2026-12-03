import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyTransitGatewayVpcAttachment =
  os.getActionModifyTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyTransitGatewayVpcAttachment =
  os.postActionModifyTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
