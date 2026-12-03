import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayVpcAttachment =
  os.getActionCreateTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayVpcAttachment =
  os.postActionCreateTransitGatewayVpcAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
