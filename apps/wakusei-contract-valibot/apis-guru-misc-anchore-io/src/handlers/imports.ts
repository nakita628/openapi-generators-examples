import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImportsImages = os.getImportsImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImportsImages = os.postImportsImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImportsImagesOperationId = os.getImportsImagesOperationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteImportsImagesOperationId = os.deleteImportsImagesOperationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImportsImagesOperationIdDockerfile =
  os.getImportsImagesOperationIdDockerfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImportsImagesOperationIdDockerfile =
  os.postImportsImagesOperationIdDockerfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImportsImagesOperationIdImageConfig =
  os.getImportsImagesOperationIdImageConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImportsImagesOperationIdImageConfig =
  os.postImportsImagesOperationIdImageConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImportsImagesOperationIdManifest = os.getImportsImagesOperationIdManifest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postImportsImagesOperationIdManifest = os.postImportsImagesOperationIdManifest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImportsImagesOperationIdPackages = os.getImportsImagesOperationIdPackages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postImportsImagesOperationIdPackages = os.postImportsImagesOperationIdPackages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImportsImagesOperationIdParentManifest =
  os.getImportsImagesOperationIdParentManifest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImportsImagesOperationIdParentManifest =
  os.postImportsImagesOperationIdParentManifest.handler(async ({ input }) => { throw new Error('Not implemented') })
