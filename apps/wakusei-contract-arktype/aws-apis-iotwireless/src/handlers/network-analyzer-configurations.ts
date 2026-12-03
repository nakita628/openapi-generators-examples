import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworkAnalyzerConfigurations = os.getNetworkAnalyzerConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNetworkAnalyzerConfigurations = os.postNetworkAnalyzerConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworkAnalyzerConfigurationsConfigurationName =
  os.getNetworkAnalyzerConfigurationsConfigurationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNetworkAnalyzerConfigurationsConfigurationName =
  os.deleteNetworkAnalyzerConfigurationsConfigurationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNetworkAnalyzerConfigurationsConfigurationName =
  os.patchNetworkAnalyzerConfigurationsConfigurationName.handler(async ({ input }) => { throw new Error('Not implemented') })
