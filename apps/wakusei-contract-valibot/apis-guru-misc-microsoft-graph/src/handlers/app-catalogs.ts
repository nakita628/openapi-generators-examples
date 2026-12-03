import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppCatalogs = os.getAppCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAppCatalogs = os.patchAppCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppCatalogsTeamsApps = os.getAppCatalogsTeamsApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppCatalogsTeamsApps = os.postAppCatalogsTeamsApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppCatalogsTeamsAppsCount = os.getAppCatalogsTeamsAppsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppCatalogsTeamsAppsTeamsAppId = os.getAppCatalogsTeamsAppsTeamsAppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppCatalogsTeamsAppsTeamsAppId = os.deleteAppCatalogsTeamsAppsTeamsAppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAppCatalogsTeamsAppsTeamsAppId = os.patchAppCatalogsTeamsAppsTeamsAppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions =
  os.getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions =
  os.postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount =
  os.getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId =
  os.getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId =
  os.deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId =
  os.patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot =
  os.getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot =
  os.deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot =
  os.patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
