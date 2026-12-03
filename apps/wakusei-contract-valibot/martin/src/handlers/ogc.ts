import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOgc = os.getOgc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcApi = os.getOgcApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcCollections = os.getOgcCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcCollectionsCollectionId = os.getOgcCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOgcCollectionsCollectionIdMap = os.getOgcCollectionsCollectionIdMap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOgcCollectionsCollectionIdTiles = os.getOgcCollectionsCollectionIdTiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOgcCollectionsCollectionIdTilesTileMatrixSetId =
  os.getOgcCollectionsCollectionIdTilesTileMatrixSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol =
  os.getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getOgcConformance = os.getOgcConformance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcMap = os.getOgcMap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcMapTiles = os.getOgcMapTiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcMapTilesTileMatrixSetId = os.getOgcMapTilesTileMatrixSetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol =
  os.getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcStyles = os.getOgcStyles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcStylesStyleId = os.getOgcStylesStyleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcStylesStyleIdMap = os.getOgcStylesStyleIdMap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcStylesStyleIdMapTiles = os.getOgcStylesStyleIdMapTiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOgcStylesStyleIdMapTilesTileMatrixSetId =
  os.getOgcStylesStyleIdMapTilesTileMatrixSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol =
  os.getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getOgcTileMatrixSets = os.getOgcTileMatrixSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOgcTileMatrixSetsTileMatrixSetId = os.getOgcTileMatrixSetsTileMatrixSetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
