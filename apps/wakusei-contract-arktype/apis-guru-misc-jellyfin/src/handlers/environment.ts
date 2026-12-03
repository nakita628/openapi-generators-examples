import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvironmentDefaultDirectoryBrowser =
  os.getEnvironmentDefaultDirectoryBrowser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentDirectoryContents = os.getEnvironmentDirectoryContents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnvironmentDrives = os.getEnvironmentDrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentNetworkShares = os.getEnvironmentNetworkShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnvironmentParentPath = os.getEnvironmentParentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvironmentValidatePath = os.postEnvironmentValidatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
