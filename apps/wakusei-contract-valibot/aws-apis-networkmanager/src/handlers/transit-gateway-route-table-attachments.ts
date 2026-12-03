import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransitGatewayRouteTableAttachments =
  os.postTransitGatewayRouteTableAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransitGatewayRouteTableAttachmentsAttachmentId =
  os.getTransitGatewayRouteTableAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
