import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountAgents = os.getAccountAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountCredentials = os.getAccountCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountCredentials = os.putAccountCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountCredentialsCredentialId = os.getAccountCredentialsCredentialId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountCredentialsCredentialId = os.deleteAccountCredentialsCredentialId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountEventsJson = os.getAccountEventsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountEventsJsonl = os.getAccountEventsJsonl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountGroups = os.getAccountGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountGroups = os.postAccountGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountGroups = os.putAccountGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountGroupsGroupId = os.getAccountGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountGroupsGroupId = os.deleteAccountGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountKeys = os.getAccountKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountKeys = os.putAccountKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountKeysKeyId = os.getAccountKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountKeysKeyId = os.deleteAccountKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountKeysKeyIdRotate = os.patchAccountKeysKeyIdRotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountLicense = os.getAccountLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountOrgs = os.getAccountOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountOrgs = os.putAccountOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountOrgsOrgId = os.getAccountOrgsOrgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountOrgsOrgId = os.deleteAccountOrgsOrgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountOrgsOrgId = os.patchAccountOrgsOrgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountOrgsOrgIdExportToken = os.deleteAccountOrgsOrgIdExportToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountOrgsOrgIdExportTokenRotate =
  os.patchAccountOrgsOrgIdExportTokenRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSites = os.getAccountSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSsoGroups = os.getAccountSsoGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountSsoGroups = os.postAccountSsoGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountSsoGroups = os.putAccountSsoGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSsoGroupsGroupMappingId = os.getAccountSsoGroupsGroupMappingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountSsoGroupsGroupMappingId = os.deleteAccountSsoGroupsGroupMappingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountTasks = os.getAccountTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountTasksTemplates = os.getAccountTasksTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountTasksTemplates = os.postAccountTasksTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountTasksTemplates = os.putAccountTasksTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountTasksTemplatesScanTemplateId =
  os.getAccountTasksTemplatesScanTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountTasksTemplatesScanTemplateId =
  os.deleteAccountTasksTemplatesScanTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountUsers = os.getAccountUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountUsers = os.putAccountUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountUsersInvite = os.putAccountUsersInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountUsersUserId = os.getAccountUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountUsersUserId = os.deleteAccountUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountUsersUserId = os.patchAccountUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountUsersUserIdResetLockout = os.patchAccountUsersUserIdResetLockout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountUsersUserIdResetMFA = os.patchAccountUsersUserIdResetMFA.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountUsersUserIdResetPassword = os.patchAccountUsersUserIdResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
