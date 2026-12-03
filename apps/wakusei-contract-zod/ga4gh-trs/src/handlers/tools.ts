import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getToolsId = os.getToolsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsIdVersions = os.getToolsIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsIdVersionsVersionId = os.getToolsIdVersionsVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTools = os.getTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsIdVersionsVersionIdTypeDescriptor =
  os.getToolsIdVersionsVersionIdTypeDescriptor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsIdVersionsVersionIdTypeDescriptorRelativePath =
  os.getToolsIdVersionsVersionIdTypeDescriptorRelativePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsIdVersionsVersionIdTypeTests = os.getToolsIdVersionsVersionIdTypeTests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolsIdVersionsVersionIdTypeFiles = os.getToolsIdVersionsVersionIdTypeFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolsIdVersionsVersionIdContainerfile =
  os.getToolsIdVersionsVersionIdContainerfile.handler(async ({ input }) => { throw new Error('Not implemented') })
