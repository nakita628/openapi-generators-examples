import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransitGatewayPeerings = os.postTransitGatewayPeerings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransitGatewayPeeringsPeeringId = os.getTransitGatewayPeeringsPeeringId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
