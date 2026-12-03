import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteV2AliasesAliasId = os.deleteV2AliasesAliasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DeploymentsIdOrUrlEvents = os.getV2DeploymentsIdOrUrlEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DeploymentsIdAliases = os.getV2DeploymentsIdAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2DeploymentsIdAliases = os.postV2DeploymentsIdAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2DomainsDomainRecords = os.postV2DomainsDomainRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2DomainsDomainRecordsRecordId = os.deleteV2DomainsDomainRecordsRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Files = os.postV2Files.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2IntegrationsLogDrains = os.getV2IntegrationsLogDrains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2IntegrationsLogDrains = os.postV2IntegrationsLogDrains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2SecretsIdOrName = os.deleteV2SecretsIdOrName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SecretsName = os.postV2SecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2SecretsName = os.patchV2SecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Teams = os.getV2Teams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TeamsTeamId = os.getV2TeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2TeamsTeamId = os.patchV2TeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TeamsTeamIdMembers = os.getV2TeamsTeamIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2User = os.getV2User.handler(async ({ input }) => { throw new Error('Not implemented') })
