import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScrobbleEpisodes = os.postScrobbleEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScrobbleEpisodesEpisodeId = os.putScrobbleEpisodesEpisodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScrobbleShows = os.postScrobbleShows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScrobbleShowsShowId = os.getScrobbleShowsShowId.handler(async ({ input }) => { throw new Error('Not implemented') })
