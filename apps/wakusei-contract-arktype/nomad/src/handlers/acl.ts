import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAclBootstrap = os.postAclBootstrap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAclPolicies = os.getAclPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAclPolicyPolicyName = os.getAclPolicyPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAclPolicyPolicyName = os.postAclPolicyPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAclPolicyPolicyName = os.deleteAclPolicyPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAclToken = os.getAclToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAclTokenTokenAccessor = os.getAclTokenTokenAccessor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAclTokenTokenAccessor = os.postAclTokenTokenAccessor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAclTokenTokenAccessor = os.deleteAclTokenTokenAccessor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAclTokenOnetime = os.postAclTokenOnetime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAclTokenOnetimeExchange = os.postAclTokenOnetimeExchange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAclTokens = os.getAclTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
