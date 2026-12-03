import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVerifiedAccessEndpointPolicy =
  os.getActionModifyVerifiedAccessEndpointPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVerifiedAccessEndpointPolicy =
  os.postActionModifyVerifiedAccessEndpointPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
