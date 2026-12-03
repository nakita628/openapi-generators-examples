import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1DeploymentsDeploymentIdChecks = os.getV1DeploymentsDeploymentIdChecks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DeploymentsDeploymentIdChecks = os.postV1DeploymentsDeploymentIdChecks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DeploymentsDeploymentIdChecksCheckId =
  os.getV1DeploymentsDeploymentIdChecksCheckId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DeploymentsDeploymentIdChecksCheckId =
  os.patchV1DeploymentsDeploymentIdChecksCheckId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DeploymentsDeploymentIdChecksCheckIdRerequest =
  os.postV1DeploymentsDeploymentIdChecksCheckIdRerequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DomainsRecordsRecordId = os.patchV1DomainsRecordsRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1IntegrationsConfigurationId = os.getV1IntegrationsConfigurationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1IntegrationsConfigurationId = os.deleteV1IntegrationsConfigurationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1IntegrationsConfigurations = os.getV1IntegrationsConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1IntegrationsGitNamespaces = os.getV1IntegrationsGitNamespaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1IntegrationsLogDrainsId = os.deleteV1IntegrationsLogDrainsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1IntegrationsSearchRepo = os.getV1IntegrationsSearchRepo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1LogDrains = os.getV1LogDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1LogDrains = os.postV1LogDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LogDrainsId = os.getV1LogDrainsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1LogDrainsId = os.deleteV1LogDrainsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsIdOrNameEnvId = os.getV1ProjectsIdOrNameEnvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Teams = os.postV1Teams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TeamsTeamId = os.deleteV1TeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TeamsTeamIdInvitesInviteId = os.deleteV1TeamsTeamIdInvitesInviteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TeamsTeamIdMembers = os.postV1TeamsTeamIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TeamsTeamIdMembersTeamsJoin = os.postV1TeamsTeamIdMembersTeamsJoin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1TeamsTeamIdMembersUid = os.deleteV1TeamsTeamIdMembersUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1TeamsTeamIdMembersUid = os.patchV1TeamsTeamIdMembersUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TeamsTeamIdRequest = os.postV1TeamsTeamIdRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsTeamIdRequestUserId = os.getV1TeamsTeamIdRequestUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1User = os.deleteV1User.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Webhooks = os.getV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Webhooks = os.postV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WebhooksId = os.getV1WebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1WebhooksId = os.deleteV1WebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
