import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAssets = os.postAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAssets = os.putAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssets = os.deleteAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetsBulkUploadCheck = os.postAssetsBulkUploadCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssetsCopy = os.putAssetsCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetsJobs = os.postAssetsJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAssetsMetadata = os.putAssetsMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsMetadata = os.deleteAssetsMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsStatistics = os.getAssetsStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsId = os.getAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAssetsId = os.putAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdEdits = os.getAssetsIdEdits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAssetsIdEdits = os.putAssetsIdEdits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsIdEdits = os.deleteAssetsIdEdits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdMetadata = os.getAssetsIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAssetsIdMetadata = os.putAssetsIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdMetadataKey = os.getAssetsIdMetadataKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsIdMetadataKey = os.deleteAssetsIdMetadataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssetsIdOcr = os.getAssetsIdOcr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdOriginal = os.getAssetsIdOriginal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdThumbnail = os.getAssetsIdThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdVideoPlayback = os.getAssetsIdVideoPlayback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdVideoStreamMainM3u8 = os.getAssetsIdVideoStreamMainM3u8.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAssetsIdVideoStreamSessionId = os.deleteAssetsIdVideoStreamSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8 =
  os.getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsIdVideoStreamSessionIdVariantIndexFilename =
  os.getAssetsIdVideoStreamSessionIdVariantIndexFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
