import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthenticationMethodsPolicy = os.getAuthenticationMethodsPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuthenticationMethodsPolicy = os.patchAuthenticationMethodsPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthenticationMethodsPolicyAuthenticationMethodConfigurations =
  os.getAuthenticationMethodsPolicyAuthenticationMethodConfigurations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postAuthenticationMethodsPolicyAuthenticationMethodConfigurations =
  os.postAuthenticationMethodsPolicyAuthenticationMethodConfigurations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount =
  os.getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os.getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os.deleteAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os.patchAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
