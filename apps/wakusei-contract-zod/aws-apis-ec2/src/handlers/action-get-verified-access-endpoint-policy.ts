import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetVerifiedAccessEndpointPolicy =
  os.getActionGetVerifiedAccessEndpointPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetVerifiedAccessEndpointPolicy =
  os.postActionGetVerifiedAccessEndpointPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
