import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMe = os.patchMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAlbums = os.getMeAlbums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAlbums = os.postMeAlbums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAlbumsAlbumId = os.getMeAlbumsAlbumId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAlbumsAlbumId = os.deleteMeAlbumsAlbumId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAlbumsAlbumId = os.patchMeAlbumsAlbumId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAlbumsAlbumIdVideos = os.getMeAlbumsAlbumIdVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeAlbumsAlbumIdVideos = os.putMeAlbumsAlbumIdVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAlbumsAlbumIdVideosVideoId = os.getMeAlbumsAlbumIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeAlbumsAlbumIdVideosVideoId = os.putMeAlbumsAlbumIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeAlbumsAlbumIdVideosVideoId = os.deleteMeAlbumsAlbumIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail =
  os.postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAppearances = os.getMeAppearances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCategories = os.getMeCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCategoriesCategory = os.getMeCategoriesCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeCategoriesCategory = os.putMeCategoriesCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCategoriesCategory = os.deleteMeCategoriesCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChannels = os.getMeChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChannelsChannelId = os.getMeChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeChannelsChannelId = os.putMeChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChannelsChannelId = os.deleteMeChannelsChannelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCustomlogos = os.getMeCustomlogos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCustomlogos = os.postMeCustomlogos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCustomlogosLogoId = os.getMeCustomlogosLogoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFeed = os.getMeFeed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowers = os.getMeFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowing = os.getMeFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeFollowing = os.postMeFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowingFollowUserId = os.getMeFollowingFollowUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeFollowingFollowUserId = os.putMeFollowingFollowUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeFollowingFollowUserId = os.deleteMeFollowingFollowUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeGroups = os.getMeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeGroupsGroupId = os.getMeGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeGroupsGroupId = os.putMeGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeGroupsGroupId = os.deleteMeGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeLikes = os.getMeLikes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeLikesVideoId = os.getMeLikesVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeLikesVideoId = os.putMeLikesVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeLikesVideoId = os.deleteMeLikesVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOndemandPages = os.getMeOndemandPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOndemandPages = os.postMeOndemandPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOndemandPurchases = os.getMeOndemandPurchases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOndemandPurchasesOndemandId = os.getMeOndemandPurchasesOndemandId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePictures = os.getMePictures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePictures = os.postMePictures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePicturesPortraitsetId = os.getMePicturesPortraitsetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMePicturesPortraitsetId = os.deleteMePicturesPortraitsetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMePicturesPortraitsetId = os.patchMePicturesPortraitsetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePortfolios = os.getMePortfolios.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePortfoliosPortfolioId = os.getMePortfoliosPortfolioId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePortfoliosPortfolioIdVideos = os.getMePortfoliosPortfolioIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePortfoliosPortfolioIdVideosVideoId =
  os.getMePortfoliosPortfolioIdVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMePortfoliosPortfolioIdVideosVideoId =
  os.putMePortfoliosPortfolioIdVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePortfoliosPortfolioIdVideosVideoId =
  os.deleteMePortfoliosPortfolioIdVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePresets = os.getMePresets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePresetsPresetId = os.getMePresetsPresetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePresetsPresetId = os.patchMePresetsPresetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePresetsPresetIdVideos = os.getMePresetsPresetIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeProjects = os.getMeProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeProjects = os.postMeProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeProjectsProjectId = os.getMeProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeProjectsProjectId = os.deleteMeProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeProjectsProjectId = os.patchMeProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeProjectsProjectIdVideos = os.getMeProjectsProjectIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeProjectsProjectIdVideos = os.putMeProjectsProjectIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeProjectsProjectIdVideos = os.deleteMeProjectsProjectIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeProjectsProjectIdVideosVideoId = os.putMeProjectsProjectIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeProjectsProjectIdVideosVideoId =
  os.deleteMeProjectsProjectIdVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeVideos = os.getMeVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeVideos = os.postMeVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeVideosVideoId = os.getMeVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeWatchedVideos = os.getMeWatchedVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeWatchedVideos = os.deleteMeWatchedVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeWatchedVideosVideoId = os.deleteMeWatchedVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeWatchlater = os.getMeWatchlater.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeWatchlaterVideoId = os.getMeWatchlaterVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeWatchlaterVideoId = os.putMeWatchlaterVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeWatchlaterVideoId = os.deleteMeWatchlaterVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
