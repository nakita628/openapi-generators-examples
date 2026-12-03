import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScopes = os.getScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScopesRequests = os.getScopesRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScopesRequestsRequestId = os.deleteScopesRequestsRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchScopesRequestsRequestIdApprove = os.patchScopesRequestsRequestIdApprove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
