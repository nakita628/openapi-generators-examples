import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBooksV1CloudloadingAddBook = os.postBooksV1CloudloadingAddBook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1CloudloadingDeleteBook = os.postBooksV1CloudloadingDeleteBook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1CloudloadingUpdateBook = os.postBooksV1CloudloadingUpdateBook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1DictionaryListOfflineMetadata =
  os.getBooksV1DictionaryListOfflineMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1FamilysharingGetFamilyInfo = os.getBooksV1FamilysharingGetFamilyInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1FamilysharingShare = os.postBooksV1FamilysharingShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1FamilysharingUnshare = os.postBooksV1FamilysharingUnshare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1MyconfigGetUserSettings = os.getBooksV1MyconfigGetUserSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1MyconfigReleaseDownloadAccess =
  os.postBooksV1MyconfigReleaseDownloadAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooksV1MyconfigRequestAccess = os.postBooksV1MyconfigRequestAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1MyconfigSyncVolumeLicenses =
  os.postBooksV1MyconfigSyncVolumeLicenses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooksV1MyconfigUpdateUserSettings =
  os.postBooksV1MyconfigUpdateUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1MylibraryAnnotations = os.getBooksV1MylibraryAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1MylibraryAnnotations = os.postBooksV1MylibraryAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1MylibraryAnnotationsSummary =
  os.postBooksV1MylibraryAnnotationsSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBooksV1MylibraryAnnotationsAnnotationId =
  os.putBooksV1MylibraryAnnotationsAnnotationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBooksV1MylibraryAnnotationsAnnotationId =
  os.deleteBooksV1MylibraryAnnotationsAnnotationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1MylibraryBookshelves = os.getBooksV1MylibraryBookshelves.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1MylibraryBookshelvesShelf = os.getBooksV1MylibraryBookshelvesShelf.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1MylibraryBookshelvesShelfAddVolume =
  os.postBooksV1MylibraryBookshelvesShelfAddVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooksV1MylibraryBookshelvesShelfClearVolumes =
  os.postBooksV1MylibraryBookshelvesShelfClearVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooksV1MylibraryBookshelvesShelfMoveVolume =
  os.postBooksV1MylibraryBookshelvesShelfMoveVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooksV1MylibraryBookshelvesShelfRemoveVolume =
  os.postBooksV1MylibraryBookshelvesShelfRemoveVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1MylibraryBookshelvesShelfVolumes =
  os.getBooksV1MylibraryBookshelvesShelfVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1MylibraryReadingpositionsVolumeId =
  os.getBooksV1MylibraryReadingpositionsVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooksV1MylibraryReadingpositionsVolumeIdSetPosition =
  os.postBooksV1MylibraryReadingpositionsVolumeIdSetPosition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1NotificationGet = os.getBooksV1NotificationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1OnboardingListCategories = os.getBooksV1OnboardingListCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1OnboardingListCategoryVolumes =
  os.getBooksV1OnboardingListCategoryVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1PersonalizedstreamGet = os.getBooksV1PersonalizedstreamGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1PromoofferAccept = os.postBooksV1PromoofferAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1PromoofferDismiss = os.postBooksV1PromoofferDismiss.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1PromoofferGet = os.getBooksV1PromoofferGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1SeriesGet = os.getBooksV1SeriesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1SeriesMembershipGet = os.getBooksV1SeriesMembershipGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1UsersUserIdBookshelves = os.getBooksV1UsersUserIdBookshelves.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1UsersUserIdBookshelvesShelf =
  os.getBooksV1UsersUserIdBookshelvesShelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1UsersUserIdBookshelvesShelfVolumes =
  os.getBooksV1UsersUserIdBookshelvesShelfVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1Volumes = os.getBooksV1Volumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesMybooks = os.getBooksV1VolumesMybooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesRecommended = os.getBooksV1VolumesRecommended.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBooksV1VolumesRecommendedRate = os.postBooksV1VolumesRecommendedRate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1VolumesUseruploaded = os.getBooksV1VolumesUseruploaded.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1VolumesVolumeId = os.getBooksV1VolumesVolumeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1VolumesVolumeIdAssociated = os.getBooksV1VolumesVolumeIdAssociated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBooksV1VolumesVolumeIdLayersLayerId =
  os.getBooksV1VolumesVolumeIdLayersLayerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId =
  os.getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesVolumeIdLayersLayerIdData =
  os.getBooksV1VolumesVolumeIdLayersLayerIdData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId =
  os.getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesVolumeIdLayersummary =
  os.getBooksV1VolumesVolumeIdLayersummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksV1VolumesVolumeIdLayersummarySummaryId =
  os.getBooksV1VolumesVolumeIdLayersummarySummaryId.handler(async ({ input }) => { throw new Error('Not implemented') })
