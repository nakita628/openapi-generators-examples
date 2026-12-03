import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPackagesOwner = os.getPackagesOwner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPackagesOwnerTypeName = os.getPackagesOwnerTypeName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePackagesOwnerTypeName = os.deletePackagesOwnerTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPackagesOwnerTypeNameLatest = os.getPackagesOwnerTypeNameLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPackagesOwnerTypeNameLinkRepoName =
  os.postPackagesOwnerTypeNameLinkRepoName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPackagesOwnerTypeNameUnlink = os.postPackagesOwnerTypeNameUnlink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPackagesOwnerTypeNameVersion = os.getPackagesOwnerTypeNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePackagesOwnerTypeNameVersion = os.deletePackagesOwnerTypeNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPackagesOwnerTypeNameVersionFiles = os.getPackagesOwnerTypeNameVersionFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
