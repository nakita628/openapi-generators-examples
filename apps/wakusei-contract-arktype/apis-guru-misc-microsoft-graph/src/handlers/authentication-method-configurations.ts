import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthenticationMethodConfigurations =
  os.getAuthenticationMethodConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthenticationMethodConfigurations =
  os.postAuthenticationMethodConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthenticationMethodConfigurationsCount =
  os.getAuthenticationMethodConfigurationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os.getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os.deleteAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os.patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
