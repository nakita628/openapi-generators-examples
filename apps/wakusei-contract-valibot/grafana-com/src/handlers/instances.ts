import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInstances = os.getInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstances = os.postInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesInstanceId = os.getInstancesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesInstanceId = os.postInstancesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstancesInstanceId = os.deleteInstancesInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesInstanceIdPlugins = os.getInstancesInstanceIdPlugins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInstancesInstanceIdPlugins = os.postInstancesInstanceIdPlugins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesInstanceIdPluginsPluginSlugOrId =
  os.getInstancesInstanceIdPluginsPluginSlugOrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesInstanceIdPluginsPluginSlugOrId =
  os.postInstancesInstanceIdPluginsPluginSlugOrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstancesInstanceIdPluginsPluginSlugOrId =
  os.deleteInstancesInstanceIdPluginsPluginSlugOrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesInstanceIdReadiness = os.getInstancesInstanceIdReadiness.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesInstanceIdConnections = os.getInstancesInstanceIdConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInstancesInstanceIdApiServiceaccounts =
  os.postInstancesInstanceIdApiServiceaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesInstanceIdApiServiceaccountsSearch =
  os.getInstancesInstanceIdApiServiceaccountsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesInstanceIdApiServiceaccountsServiceAccountId =
  os.getInstancesInstanceIdApiServiceaccountsServiceAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountId =
  os.deleteInstancesInstanceIdApiServiceaccountsServiceAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens =
  os.getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens =
  os.postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId =
  os.deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInstancesInstanceIdUsers = os.getInstancesInstanceIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
