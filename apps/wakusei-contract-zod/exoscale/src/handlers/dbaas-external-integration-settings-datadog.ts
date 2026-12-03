import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasExternalIntegrationSettingsDatadogIntegrationId =
  os.getDbaasExternalIntegrationSettingsDatadogIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasExternalIntegrationSettingsDatadogIntegrationId =
  os.postDbaasExternalIntegrationSettingsDatadogIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
