import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteVideosActiveEncodings = os.deleteVideosActiveEncodings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVideosMergeVersions = os.postVideosMergeVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdAdditionalParts = os.getVideosItemIdAdditionalParts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVideosItemIdAlternateSources = os.deleteVideosItemIdAlternateSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVideosItemIdSubtitles = os.postVideosItemIdSubtitles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVideosItemIdSubtitlesIndex = os.deleteVideosItemIdSubtitlesIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVideosItemIdHlsPlaylistIdStreamM3u8 =
  os.getVideosItemIdHlsPlaylistIdStreamM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer =
  os.getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdHls1PlaylistIdSegmentIdContainer =
  os.getVideosItemIdHls1PlaylistIdSegmentIdContainer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdLiveM3u8 = os.getVideosItemIdLiveM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdMainM3u8 = os.getVideosItemIdMainM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdMasterM3u8 = os.getVideosItemIdMasterM3u8.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVideosItemIdStream = os.getVideosItemIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat =
  os.getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8 =
  os.getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat =
  os.getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getVideosItemIdStreamContainer = os.getVideosItemIdStreamContainer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVideosVideoIdMediaSourceIdAttachmentsIndex =
  os.getVideosVideoIdMediaSourceIdAttachmentsIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
