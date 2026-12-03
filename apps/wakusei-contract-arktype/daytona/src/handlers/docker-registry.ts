import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDockerRegistry = os.getDockerRegistry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDockerRegistry = os.postDockerRegistry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDockerRegistryRegistryPushAccess = os.getDockerRegistryRegistryPushAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDockerRegistryId = os.getDockerRegistryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDockerRegistryId = os.deleteDockerRegistryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDockerRegistryId = os.patchDockerRegistryId.handler(async ({ input }) => { throw new Error('Not implemented') })
