import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDeploysDeployIdCancel = os.postDeploysDeployIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeploysDeployId = os.getDeploysDeployId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeploysDeployId = os.deleteDeploysDeployId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeploysDeployIdLock = os.postDeploysDeployIdLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeploysDeployIdUnlock = os.postDeploysDeployIdUnlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeploysDeployIdFilesPath = os.putDeploysDeployIdFilesPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeploysDeployIdFunctionsName = os.putDeploysDeployIdFunctionsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeploysDeployIdServerCodeSha = os.putDeploysDeployIdServerCodeSha.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeploysDeployIdEdgeFunctionsCodeSha =
  os.putDeploysDeployIdEdgeFunctionsCodeSha.handler(async ({ input }) => { throw new Error('Not implemented') })
