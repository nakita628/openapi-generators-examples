import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayPeeringAttachment =
  os.getActionDeleteTransitGatewayPeeringAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTransitGatewayPeeringAttachment =
  os.postActionDeleteTransitGatewayPeeringAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
