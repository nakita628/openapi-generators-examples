import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAssetsAssetIdAssociate = os.postAssetsAssetIdAssociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssets = os.getAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssets = os.postAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetId = os.getAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAssetsAssetId = os.putAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsAssetId = os.deleteAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetIdPropertiesPropertyId = os.getAssetsAssetIdPropertiesPropertyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssetsAssetIdPropertiesPropertyId = os.putAssetsAssetIdPropertiesPropertyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssetsAssetIdDisassociate = os.postAssetsAssetIdDisassociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssetsAssetIdProperties = os.getAssetsAssetIdProperties.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssetsAssetIdAssetRelationshipsTraversalType =
  os.getAssetsAssetIdAssetRelationshipsTraversalType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetIdHierarchies = os.getAssetsAssetIdHierarchies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
