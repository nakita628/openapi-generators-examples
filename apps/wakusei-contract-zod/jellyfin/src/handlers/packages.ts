import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPackages = os.getPackages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPackagesName = os.getPackagesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPackagesInstalledName = os.postPackagesInstalledName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePackagesInstallingPackageId = os.deletePackagesInstallingPackageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
