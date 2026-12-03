import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCoreNetworks = os.getCoreNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreNetworks = os.postCoreNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreNetworksCoreNetworkId = os.getCoreNetworksCoreNetworkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCoreNetworksCoreNetworkId = os.deleteCoreNetworksCoreNetworkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCoreNetworksCoreNetworkId = os.patchCoreNetworksCoreNetworkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId =
  os.deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute =
  os.postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId =
  os.getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId =
  os.getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCoreNetworksCoreNetworkIdCoreNetworkPolicy =
  os.getCoreNetworksCoreNetworkIdCoreNetworkPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreNetworksCoreNetworkIdCoreNetworkPolicy =
  os.postCoreNetworksCoreNetworkIdCoreNetworkPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions =
  os.getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore =
  os.postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
