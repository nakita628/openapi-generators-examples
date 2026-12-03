import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOwnership = os.getOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOwnershipInstall = os.postOwnershipInstall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOwnershipUninstallOwnershipId = os.postOwnershipUninstallOwnershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOwnershipOwnershipId = os.getOwnershipOwnershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOwnershipOwnershipId = os.postOwnershipOwnershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOwnershipOwnershipId = os.patchOwnershipOwnershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
