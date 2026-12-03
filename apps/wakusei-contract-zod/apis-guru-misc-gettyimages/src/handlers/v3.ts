import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3AffiliatesSearchImages = os.getV3AffiliatesSearchImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3AffiliatesSearchVideos = os.getV3AffiliatesSearchVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3ArtistsImages = os.getV3ArtistsImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ArtistsVideos = os.getV3ArtistsVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV3AssetChangesChangeSets = os.putV3AssetChangesChangeSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3AssetChangesChangeSetsChangeSetId =
  os.deleteV3AssetChangesChangeSetsChangeSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3AssetChangesChannels = os.getV3AssetChangesChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3AssetLicensingAssetId = os.postV3AssetLicensingAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3AssetManagementAssetsSendEvents = os.getV3AssetManagementAssetsSendEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3Boards = os.getV3Boards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3Boards = os.postV3Boards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3BoardsBoardId = os.getV3BoardsBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV3BoardsBoardId = os.putV3BoardsBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3BoardsBoardId = os.deleteV3BoardsBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV3BoardsBoardIdAssets = os.putV3BoardsBoardIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3BoardsBoardIdAssets = os.deleteV3BoardsBoardIdAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV3BoardsBoardIdAssetsAssetId = os.putV3BoardsBoardIdAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3BoardsBoardIdAssetsAssetId = os.deleteV3BoardsBoardIdAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3BoardsBoardIdComments = os.getV3BoardsBoardIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3BoardsBoardIdComments = os.postV3BoardsBoardIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3BoardsBoardIdCommentsCommentId =
  os.deleteV3BoardsBoardIdCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Collections = os.getV3Collections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Countries = os.getV3Countries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3CustomersCurrent = os.getV3CustomersCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Downloads = os.getV3Downloads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3DownloadsImagesId = os.postV3DownloadsImagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3DownloadsVideosId = os.postV3DownloadsVideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Events = os.getV3Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3EventsId = os.getV3EventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Images = os.getV3Images.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ImagesId = os.getV3ImagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ImagesIdDownloadhistory = os.getV3ImagesIdDownloadhistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3ImagesIdSameSeries = os.getV3ImagesIdSameSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ImagesIdSimilar = os.getV3ImagesIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3OrdersId = os.getV3OrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Products = os.getV3Products.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PurchasedAssets = os.getV3PurchasedAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV3SearchByImageUploadsFileName = os.putV3SearchByImageUploadsFileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SearchEvents = os.getV3SearchEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3SearchImages = os.getV3SearchImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3SearchImagesCreative = os.getV3SearchImagesCreative.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SearchImagesCreativeByImage = os.getV3SearchImagesCreativeByImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SearchImagesEditorial = os.getV3SearchImagesEditorial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SearchVideosCreative = os.getV3SearchVideosCreative.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SearchVideosCreativeByImage = os.getV3SearchVideosCreativeByImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SearchVideosEditorial = os.getV3SearchVideosEditorial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV3UsageBatchesId = os.putV3UsageBatchesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Videos = os.getV3Videos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3VideosId = os.getV3VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3VideosIdDownloadhistory = os.getV3VideosIdDownloadhistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3VideosIdSameSeries = os.getV3VideosIdSameSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3VideosIdSimilar = os.getV3VideosIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
