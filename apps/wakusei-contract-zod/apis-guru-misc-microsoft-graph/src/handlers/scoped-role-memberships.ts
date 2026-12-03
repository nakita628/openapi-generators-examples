import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScopedRoleMemberships = os.getScopedRoleMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScopedRoleMemberships = os.postScopedRoleMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScopedRoleMembershipsCount = os.getScopedRoleMembershipsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScopedRoleMembershipsScopedRoleMembershipId =
  os.getScopedRoleMembershipsScopedRoleMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScopedRoleMembershipsScopedRoleMembershipId =
  os.deleteScopedRoleMembershipsScopedRoleMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchScopedRoleMembershipsScopedRoleMembershipId =
  os.patchScopedRoleMembershipsScopedRoleMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
