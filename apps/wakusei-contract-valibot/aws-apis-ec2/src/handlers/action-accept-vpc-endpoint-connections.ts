import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptVpcEndpointConnections =
  os.getActionAcceptVpcEndpointConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAcceptVpcEndpointConnections =
  os.postActionAcceptVpcEndpointConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
