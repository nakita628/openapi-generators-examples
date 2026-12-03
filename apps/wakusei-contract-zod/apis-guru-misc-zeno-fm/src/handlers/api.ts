import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV2PodcastsCategories = os.getApiV2PodcastsCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2PodcastsCountries = os.getApiV2PodcastsCountries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2PodcastsCreate = os.postApiV2PodcastsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2PodcastsLanguages = os.getApiV2PodcastsLanguages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2PodcastsSearch = os.postApiV2PodcastsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2PodcastsPodcastKey = os.getApiV2PodcastsPodcastKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV2PodcastsPodcastKey = os.putApiV2PodcastsPodcastKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2PodcastsPodcastKey = os.deleteApiV2PodcastsPodcastKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2PodcastsPodcastKeyEpisodes = os.getApiV2PodcastsPodcastKeyEpisodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2PodcastsPodcastKeyEpisodesCreate =
  os.postApiV2PodcastsPodcastKeyEpisodesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2PodcastsPodcastKeyEpisodesEpisodeKey =
  os.getApiV2PodcastsPodcastKeyEpisodesEpisodeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV2PodcastsPodcastKeyEpisodesEpisodeKey =
  os.putApiV2PodcastsPodcastKeyEpisodesEpisodeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey =
  os.deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2StationsCountries = os.getApiV2StationsCountries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2StationsGenres = os.getApiV2StationsGenres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2StationsLanguages = os.getApiV2StationsLanguages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2StationsList = os.getApiV2StationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2StationsSearch = os.postApiV2StationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
