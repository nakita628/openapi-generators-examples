import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptTransitGatewayPeeringAttachment =
  os.getActionAcceptTransitGatewayPeeringAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAcceptTransitGatewayPeeringAttachment =
  os.postActionAcceptTransitGatewayPeeringAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
