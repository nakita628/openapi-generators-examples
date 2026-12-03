import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatalogue = os.getCatalogue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogueCatalogueId = os.getCatalogueCatalogueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogueCatalogueIdAsset = os.getCatalogueCatalogueIdAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogueCatalogueIdAssetAssetId = os.getCatalogueCatalogueIdAssetAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
