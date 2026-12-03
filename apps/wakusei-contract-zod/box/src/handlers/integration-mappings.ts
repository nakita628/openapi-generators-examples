import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrationMappingsSlack = os.getIntegrationMappingsSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIntegrationMappingsSlack = os.postIntegrationMappingsSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putIntegrationMappingsSlackIntegrationMappingId =
  os.putIntegrationMappingsSlackIntegrationMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationMappingsSlackIntegrationMappingId =
  os.deleteIntegrationMappingsSlackIntegrationMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationMappingsTeams = os.getIntegrationMappingsTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIntegrationMappingsTeams = os.postIntegrationMappingsTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putIntegrationMappingsTeamsIntegrationMappingId =
  os.putIntegrationMappingsTeamsIntegrationMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationMappingsTeamsIntegrationMappingId =
  os.deleteIntegrationMappingsTeamsIntegrationMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
