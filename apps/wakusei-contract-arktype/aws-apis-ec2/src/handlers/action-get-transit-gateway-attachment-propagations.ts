import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTransitGatewayAttachmentPropagations =
  os.getActionGetTransitGatewayAttachmentPropagations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetTransitGatewayAttachmentPropagations =
  os.postActionGetTransitGatewayAttachmentPropagations.handler(async ({ input }) => { throw new Error('Not implemented') })
