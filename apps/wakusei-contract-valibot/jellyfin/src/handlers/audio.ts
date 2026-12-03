import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAudioItemIdStream = os.getAudioItemIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdStreamContainer = os.getAudioItemIdStreamContainer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAudioItemIdLyrics = os.getAudioItemIdLyrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAudioItemIdLyrics = os.postAudioItemIdLyrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAudioItemIdLyrics = os.deleteAudioItemIdLyrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdRemoteSearchLyrics = os.getAudioItemIdRemoteSearchLyrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAudioItemIdRemoteSearchLyricsLyricId =
  os.postAudioItemIdRemoteSearchLyricsLyricId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdUniversal = os.getAudioItemIdUniversal.handler(async ({ input }) => { throw new Error('Not implemented') })
