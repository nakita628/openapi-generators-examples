import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartVpcEndpointServicePrivateDnsVerification =
  os.getActionStartVpcEndpointServicePrivateDnsVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStartVpcEndpointServicePrivateDnsVerification =
  os.postActionStartVpcEndpointServicePrivateDnsVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
