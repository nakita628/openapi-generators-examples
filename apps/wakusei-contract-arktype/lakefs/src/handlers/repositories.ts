import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRepositories = os.getRepositories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositories = os.postRepositories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepository = os.getRepositoriesRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRepositoriesRepository = os.deleteRepositoriesRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryMetadata = os.getRepositoriesRepositoryMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryMetadata = os.postRepositoriesRepositoryMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRepositoriesRepositoryMetadata = os.deleteRepositoriesRepositoryMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositorySettingsGcRules =
  os.getRepositoriesRepositorySettingsGcRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositorySettingsGcRules =
  os.putRepositoriesRepositorySettingsGcRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepositoriesRepositorySettingsGcRules =
  os.deleteRepositoriesRepositorySettingsGcRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositorySettingsBranchProtection =
  os.getRepositoriesRepositorySettingsBranchProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositorySettingsBranchProtection =
  os.putRepositoriesRepositorySettingsBranchProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryRefsDump = os.putRepositoriesRepositoryRefsDump.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRepositoriesRepositoryRefsRestore = os.putRepositoriesRepositoryRefsRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryDump = os.getRepositoriesRepositoryDump.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryDump = os.postRepositoriesRepositoryDump.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryRestore = os.getRepositoriesRepositoryRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryRestore = os.postRepositoriesRepositoryRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryTags = os.getRepositoriesRepositoryTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryTags = os.postRepositoriesRepositoryTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryTagsTag = os.getRepositoriesRepositoryTagsTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRepositoriesRepositoryTagsTag = os.deleteRepositoriesRepositoryTagsTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryBranches = os.getRepositoriesRepositoryBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryBranches = os.postRepositoriesRepositoryBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryRefsRefCommits =
  os.getRepositoriesRepositoryRefsRefCommits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchCommits =
  os.postRepositoriesRepositoryBranchesBranchCommits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryCommits = os.postRepositoriesRepositoryCommits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryBranchesBranch =
  os.getRepositoriesRepositoryBranchesBranch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranch =
  os.putRepositoriesRepositoryBranchesBranch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepositoriesRepositoryBranchesBranch =
  os.deleteRepositoriesRepositoryBranchesBranch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranchHardReset =
  os.putRepositoriesRepositoryBranchesBranchHardReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchRevert =
  os.postRepositoriesRepositoryBranchesBranchRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchCherryPick =
  os.postRepositoriesRepositoryBranchesBranchCherryPick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch =
  os.getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch =
  os.postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryBranchesBranchDiff =
  os.getRepositoriesRepositoryBranchesBranchDiff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryRefsLeftRefDiffRightRef =
  os.getRepositoriesRepositoryRefsLeftRefDiffRightRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryCommitsCommitId =
  os.getRepositoriesRepositoryCommitsCommitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryRefsRefObjects =
  os.getRepositoriesRepositoryRefsRefObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchStagingPmpu =
  os.postRepositoriesRepositoryBranchesBranchStagingPmpu.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId =
  os.putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId =
  os.deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber =
  os.putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy =
  os.putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getRepositoriesRepositoryBranchesBranchStagingBacking =
  os.getRepositoriesRepositoryBranchesBranchStagingBacking.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranchStagingBacking =
  os.putRepositoriesRepositoryBranchesBranchStagingBacking.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryBranchesBranchImport =
  os.getRepositoriesRepositoryBranchesBranchImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchImport =
  os.postRepositoriesRepositoryBranchesBranchImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepositoriesRepositoryBranchesBranchImport =
  os.deleteRepositoriesRepositoryBranchesBranchImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryBranchesBranchObjectsStageAllowed =
  os.getRepositoriesRepositoryBranchesBranchObjectsStageAllowed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchObjects =
  os.postRepositoriesRepositoryBranchesBranchObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranchObjects =
  os.putRepositoriesRepositoryBranchesBranchObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepositoriesRepositoryBranchesBranchObjects =
  os.deleteRepositoriesRepositoryBranchesBranchObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchObjectsDelete =
  os.postRepositoriesRepositoryBranchesBranchObjectsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchesBranchObjectsCopy =
  os.postRepositoriesRepositoryBranchesBranchObjectsCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryRefsRefObjectsStat =
  os.getRepositoriesRepositoryRefsRefObjectsStat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata =
  os.putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties =
  os.getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryRefsRefObjectsLs =
  os.getRepositoriesRepositoryRefsRefObjectsLs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryRefsBranchSymlink =
  os.postRepositoriesRepositoryRefsBranchSymlink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryActionsRuns = os.getRepositoriesRepositoryActionsRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryActionsRunsRunId =
  os.getRepositoriesRepositoryActionsRunsRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryActionsRunsRunIdHooks =
  os.getRepositoriesRepositoryActionsRunsRunIdHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput =
  os.getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryMetadataObjectTypeObjectId =
  os.getRepositoriesRepositoryMetadataObjectTypeObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryMetadataMetaRangeMetaRange =
  os.getRepositoriesRepositoryMetadataMetaRangeMetaRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryMetadataRangeRange =
  os.getRepositoriesRepositoryMetadataRangeRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryGcRulesSetAllowed =
  os.getRepositoriesRepositoryGcRulesSetAllowed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryGcRules = os.getRepositoriesRepositoryGcRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryGcRules = os.postRepositoriesRepositoryGcRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRepositoriesRepositoryGcRules = os.deleteRepositoriesRepositoryGcRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryGcPrepareCommits =
  os.postRepositoriesRepositoryGcPrepareCommits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryGcPrepareCommitsAsync =
  os.postRepositoriesRepositoryGcPrepareCommitsAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryGcPrepareCommitsStatus =
  os.getRepositoriesRepositoryGcPrepareCommitsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryGcPrepareUncommited =
  os.postRepositoriesRepositoryGcPrepareUncommited.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryBranchProtectionSetAllowed =
  os.getRepositoriesRepositoryBranchProtectionSetAllowed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryBranchProtection =
  os.getRepositoriesRepositoryBranchProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRepositoriesRepositoryBranchProtection =
  os.postRepositoriesRepositoryBranchProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepositoriesRepositoryBranchProtection =
  os.deleteRepositoriesRepositoryBranchProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRepositoriesRepositoryPulls = os.getRepositoriesRepositoryPulls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepositoriesRepositoryPulls = os.postRepositoriesRepositoryPulls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRepositoriesRepositoryPullsPullRequest =
  os.getRepositoriesRepositoryPullsPullRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRepositoriesRepositoryPullsPullRequest =
  os.patchRepositoriesRepositoryPullsPullRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepositoriesRepositoryPullsPullRequestMerge =
  os.putRepositoriesRepositoryPullsPullRequestMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
