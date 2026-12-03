import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProvidersLyricsLyricId = os.getProvidersLyricsLyricId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersSubtitlesSubtitlesSubtitleId =
  os.getProvidersSubtitlesSubtitlesSubtitleId.handler(async ({ input }) => { throw new Error('Not implemented') })
