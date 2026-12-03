import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserActionsJobs = os.getUserActionsJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserActionsRunners = os.getUserActionsRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserActionsRunnersRegistrationToken =
  os.postUserActionsRunnersRegistrationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserActionsRunnersRunnerId = os.getUserActionsRunnersRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserActionsRunnersRunnerId = os.deleteUserActionsRunnersRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserActionsRunnersRunnerId = os.patchUserActionsRunnersRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserActionsRuns = os.getUserActionsRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserActionsSecretsSecretname = os.putUserActionsSecretsSecretname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserActionsSecretsSecretname = os.deleteUserActionsSecretsSecretname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserActionsVariables = os.getUserActionsVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserActionsVariablesVariablename = os.getUserActionsVariablesVariablename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserActionsVariablesVariablename = os.postUserActionsVariablesVariablename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUserActionsVariablesVariablename = os.putUserActionsVariablesVariablename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserActionsVariablesVariablename =
  os.deleteUserActionsVariablesVariablename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserApplicationsOauth2 = os.getUserApplicationsOauth2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserApplicationsOauth2 = os.postUserApplicationsOauth2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserApplicationsOauth2Id = os.getUserApplicationsOauth2Id.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserApplicationsOauth2Id = os.deleteUserApplicationsOauth2Id.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserApplicationsOauth2Id = os.patchUserApplicationsOauth2Id.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserAvatar = os.postUserAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserAvatar = os.deleteUserAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserBlocks = os.getUserBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserBlocksUsername = os.getUserBlocksUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserBlocksUsername = os.putUserBlocksUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserBlocksUsername = os.deleteUserBlocksUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserEmails = os.getUserEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserEmails = os.postUserEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserEmails = os.deleteUserEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserFollowers = os.getUserFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserFollowing = os.getUserFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserFollowingUsername = os.getUserFollowingUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserFollowingUsername = os.putUserFollowingUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserFollowingUsername = os.deleteUserFollowingUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserGpgKeyToken = os.getUserGpgKeyToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserGpgKeyVerify = os.postUserGpgKeyVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGpgKeys = os.getUserGpgKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserGpgKeys = os.postUserGpgKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGpgKeysId = os.getUserGpgKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserGpgKeysId = os.deleteUserGpgKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserHooks = os.getUserHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserHooks = os.postUserHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserHooksId = os.getUserHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserHooksId = os.deleteUserHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserHooksId = os.patchUserHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserKeys = os.getUserKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserKeys = os.postUserKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserKeysId = os.getUserKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserKeysId = os.deleteUserKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserOrgs = os.getUserOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserProjects = os.getUserProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserProjects = os.postUserProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserProjectsId = os.getUserProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserProjectsId = os.deleteUserProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserProjectsId = os.patchUserProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserProjectsIdColumns = os.getUserProjectsIdColumns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserProjectsIdColumns = os.postUserProjectsIdColumns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserProjectsIdColumnsMove = os.postUserProjectsIdColumnsMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserProjectsIdColumnsColumnId = os.getUserProjectsIdColumnsColumnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserProjectsIdColumnsColumnId = os.deleteUserProjectsIdColumnsColumnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserProjectsIdColumnsColumnId = os.patchUserProjectsIdColumnsColumnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserProjectsIdColumnsColumnIdDefault =
  os.postUserProjectsIdColumnsColumnIdDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserProjectsIdColumnsColumnIdIssues =
  os.getUserProjectsIdColumnsColumnIdIssues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserProjectsIdColumnsColumnIdIssuesIssueId =
  os.postUserProjectsIdColumnsColumnIdIssuesIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserProjectsIdColumnsColumnIdIssuesIssueId =
  os.deleteUserProjectsIdColumnsColumnIdIssuesIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserProjectsIdIssuesIssueIdMove = os.postUserProjectsIdIssuesIssueIdMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserProjectsIdWorkflows = os.getUserProjectsIdWorkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserProjectsIdWorkflows = os.postUserProjectsIdWorkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserProjectsIdWorkflowsWorkflowId = os.getUserProjectsIdWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserProjectsIdWorkflowsWorkflowId =
  os.deleteUserProjectsIdWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserProjectsIdWorkflowsWorkflowId =
  os.patchUserProjectsIdWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserRepos = os.getUserRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserRepos = os.postUserRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserSettings = os.getUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserSettings = os.patchUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserStarred = os.getUserStarred.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserStarredOwnerRepo = os.getUserStarredOwnerRepo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserStarredOwnerRepo = os.putUserStarredOwnerRepo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserStarredOwnerRepo = os.deleteUserStarredOwnerRepo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserStopwatches = os.getUserStopwatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserSubscriptions = os.getUserSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserTeams = os.getUserTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserTimes = os.getUserTimes.handler(async ({ input }) => { throw new Error('Not implemented') })
