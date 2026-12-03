import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExtensions = os.getExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExtensions = os.postExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtensionsExtensionIdentifier = os.getExtensionsExtensionIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteExtensionsExtensionIdentifier = os.deleteExtensionsExtensionIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchExtensionsExtensionIdentifier = os.patchExtensionsExtensionIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
