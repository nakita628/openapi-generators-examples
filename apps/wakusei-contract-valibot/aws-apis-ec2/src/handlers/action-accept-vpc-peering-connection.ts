import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptVpcPeeringConnection = os.getActionAcceptVpcPeeringConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAcceptVpcPeeringConnection = os.postActionAcceptVpcPeeringConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
