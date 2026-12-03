import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRejectVpcPeeringConnection = os.getActionRejectVpcPeeringConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRejectVpcPeeringConnection = os.postActionRejectVpcPeeringConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
