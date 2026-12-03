import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1FilesFileKey = os.getV1FilesFileKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyNodes = os.getV1FilesFileKeyNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ImagesFileKey = os.getV1ImagesFileKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyImages = os.getV1FilesFileKeyImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyMeta = os.getV1FilesFileKeyMeta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FilesFileKeyDuplicate = os.postV1FilesFileKeyDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Teams = os.postV1Teams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsTeamId = os.getV1TeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TeamsTeamIdInvites = os.postV1TeamsTeamIdInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsTeamIdProjects = os.getV1TeamsTeamIdProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectIdMeta = os.getV1ProjectsProjectIdMeta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectIdFiles = os.getV1ProjectsProjectIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TeamsTeamIdFolders = os.postV1TeamsTeamIdFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyVersions = os.getV1FilesFileKeyVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FilesFileKeyComments = os.getV1FilesFileKeyComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FilesFileKeyComments = os.postV1FilesFileKeyComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1FilesFileKeyCommentsCommentId =
  os.deleteV1FilesFileKeyCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyCommentsCommentIdReactions =
  os.getV1FilesFileKeyCommentsCommentIdReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FilesFileKeyCommentsCommentIdReactions =
  os.postV1FilesFileKeyCommentsCommentIdReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FilesFileKeyCommentsCommentIdReactions =
  os.deleteV1FilesFileKeyCommentsCommentIdReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Me = os.getV1Me.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsTeamIdComponents = os.getV1TeamsTeamIdComponents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FilesFileKeyComponents = os.getV1FilesFileKeyComponents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ComponentsKey = os.getV1ComponentsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsTeamIdComponentSets = os.getV1TeamsTeamIdComponentSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FilesFileKeyComponentSets = os.getV1FilesFileKeyComponentSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ComponentSetsKey = os.getV1ComponentSetsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsTeamIdStyles = os.getV1TeamsTeamIdStyles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyStyles = os.getV1FilesFileKeyStyles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StylesKey = os.getV1StylesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ActivityLogs = os.getV1ActivityLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DeveloperLogs = os.postV1DeveloperLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AiUsageDaily = os.getV1AiUsageDaily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Payments = os.getV1Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileKeyVariablesLocal = os.getV1FilesFileKeyVariablesLocal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FilesFileKeyVariablesPublished = os.getV1FilesFileKeyVariablesPublished.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FilesFileKeyVariables = os.postV1FilesFileKeyVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FilesFileKeyDevResources = os.getV1FilesFileKeyDevResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DevResources = os.postV1DevResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DevResources = os.putV1DevResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FilesFileKeyDevResourcesDevResourceId =
  os.deleteV1FilesFileKeyDevResourcesDevResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnalyticsLibrariesFileKeyComponentActions =
  os.getV1AnalyticsLibrariesFileKeyComponentActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnalyticsLibrariesFileKeyComponentUsages =
  os.getV1AnalyticsLibrariesFileKeyComponentUsages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnalyticsLibrariesFileKeyStyleActions =
  os.getV1AnalyticsLibrariesFileKeyStyleActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnalyticsLibrariesFileKeyStyleUsages =
  os.getV1AnalyticsLibrariesFileKeyStyleUsages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnalyticsLibrariesFileKeyVariableActions =
  os.getV1AnalyticsLibrariesFileKeyVariableActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnalyticsLibrariesFileKeyVariableUsages =
  os.getV1AnalyticsLibrariesFileKeyVariableUsages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Oembed = os.getV1Oembed.handler(async ({ input }) => { throw new Error('Not implemented') })
