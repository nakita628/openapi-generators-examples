import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExtensions = os.getExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExtensionsName = os.patchExtensionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExtensionsBundleName = os.patchExtensionsBundleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
