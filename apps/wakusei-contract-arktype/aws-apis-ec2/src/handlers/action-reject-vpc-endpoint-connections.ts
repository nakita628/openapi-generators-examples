import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRejectVpcEndpointConnections =
  os.getActionRejectVpcEndpointConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRejectVpcEndpointConnections =
  os.postActionRejectVpcEndpointConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
