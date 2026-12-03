import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppPackages = os.getAppPackages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppPackages = os.postAppPackages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppPackagesAppPkgId = os.getAppPackagesAppPkgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppPackagesAppPkgId = os.deleteAppPackagesAppPkgId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAppPackagesAppPkgId = os.patchAppPackagesAppPkgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppPackagesAppPkgIdAppd = os.getAppPackagesAppPkgIdAppd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppPackagesAppPkgIdPackageContent = os.getAppPackagesAppPkgIdPackageContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAppPackagesAppPkgIdPackageContent = os.putAppPackagesAppPkgIdPackageContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
