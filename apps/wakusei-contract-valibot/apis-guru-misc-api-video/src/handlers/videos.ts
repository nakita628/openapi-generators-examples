import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVideos = os.getVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVideos = os.postVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosVideoId = os.getVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVideosVideoId = os.deleteVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchVideosVideoId = os.patchVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosVideoIdCaptions = os.getVideosVideoIdCaptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosVideoIdCaptionsLanguage = os.getVideosVideoIdCaptionsLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVideosVideoIdCaptionsLanguage = os.postVideosVideoIdCaptionsLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVideosVideoIdCaptionsLanguage = os.deleteVideosVideoIdCaptionsLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVideosVideoIdCaptionsLanguage = os.patchVideosVideoIdCaptionsLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVideosVideoIdChapters = os.getVideosVideoIdChapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosVideoIdChaptersLanguage = os.getVideosVideoIdChaptersLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVideosVideoIdChaptersLanguage = os.postVideosVideoIdChaptersLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVideosVideoIdChaptersLanguage = os.deleteVideosVideoIdChaptersLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVideosVideoIdSource = os.postVideosVideoIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideosVideoIdStatus = os.getVideosVideoIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVideosVideoIdThumbnail = os.postVideosVideoIdThumbnail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVideosVideoIdThumbnail = os.patchVideosVideoIdThumbnail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
