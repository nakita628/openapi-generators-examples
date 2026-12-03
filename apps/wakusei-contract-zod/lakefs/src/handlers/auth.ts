import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthExternalPrincipalLogin = os.postAuthExternalPrincipalLogin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthUsers = os.getAuthUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthUsers = os.postAuthUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthUsersUserId = os.getAuthUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthUsersUserId = os.deleteAuthUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthGroups = os.getAuthGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthGroups = os.postAuthGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthGroupsGroupId = os.getAuthGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthGroupsGroupId = os.deleteAuthGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthPolicies = os.getAuthPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPolicies = os.postAuthPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthPoliciesPolicyId = os.getAuthPoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthPoliciesPolicyId = os.putAuthPoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthPoliciesPolicyId = os.deleteAuthPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthGroupsGroupIdMembers = os.getAuthGroupsGroupIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuthGroupsGroupIdMembersUserId = os.putAuthGroupsGroupIdMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthGroupsGroupIdMembersUserId = os.deleteAuthGroupsGroupIdMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthUsersUserIdCredentials = os.getAuthUsersUserIdCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthUsersUserIdCredentials = os.postAuthUsersUserIdCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthUsersUserIdCredentialsAccessKeyId =
  os.getAuthUsersUserIdCredentialsAccessKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthUsersUserIdCredentialsAccessKeyId =
  os.deleteAuthUsersUserIdCredentialsAccessKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthUsersUserIdGroups = os.getAuthUsersUserIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthUsersUserIdPolicies = os.getAuthUsersUserIdPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuthUsersUserIdPoliciesPolicyId = os.putAuthUsersUserIdPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthUsersUserIdPoliciesPolicyId =
  os.deleteAuthUsersUserIdPoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthUsersUserIdExternalPrincipals =
  os.postAuthUsersUserIdExternalPrincipals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthUsersUserIdExternalPrincipals =
  os.deleteAuthUsersUserIdExternalPrincipals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthUsersUserIdExternalPrincipalsLs =
  os.getAuthUsersUserIdExternalPrincipalsLs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthExternalPrincipals = os.getAuthExternalPrincipals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthGroupsGroupIdPolicies = os.getAuthGroupsGroupIdPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuthGroupsGroupIdPoliciesPolicyId = os.putAuthGroupsGroupIdPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthGroupsGroupIdPoliciesPolicyId =
  os.deleteAuthGroupsGroupIdPoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
