import { os } from '@orpc/server'
import { type } from 'arktype'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

export const getApiV2PodcastsCategories = os
  .route({
    method: 'GET',
    path: '/api/v2/podcasts/categories',
    tags: ['API-v2'],
    description:
      'Get the list of Categories that can be used to filter podcasts in the search podcasts request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PodcastsCountries = os
  .route({
    method: 'GET',
    path: '/api/v2/podcasts/countries',
    tags: ['API-v2'],
    description:
      'Get the list of Countries that can be used to filter podcasts in the search podcasts request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PodcastsCreate = os
  .route({
    method: 'POST',
    path: '/api/v2/podcasts/create',
    tags: ['API-v2'],
    description: 'Create podcast',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PodcastsLanguages = os
  .route({
    method: 'GET',
    path: '/api/v2/podcasts/languages',
    tags: ['API-v2'],
    description:
      'Get the list of Languages that can be used to filter podcasts in the search podcasts request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PodcastsSearch = os
  .route({
    method: 'POST',
    path: '/api/v2/podcasts/search',
    tags: ['API-v2'],
    description: 'Search podcasts',
  })
  .input(PodcastSearchParamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PodcastsPodcastKey = os
  .route({
    method: 'GET',
    path: '/api/v2/podcasts/{podcastKey}',
    tags: ['API-v2'],
    description: 'Get podcast',
  })
  .input(type({ podcastKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2PodcastsPodcastKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/podcasts/{podcastKey}',
    tags: ['API-v2'],
    description: 'Update podcast',
  })
  .input(type({ podcastKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PodcastsPodcastKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/podcasts/{podcastKey}',
    tags: ['API-v2'],
    description: 'Delete podcast',
  })
  .input(type({ podcastKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PodcastsPodcastKeyEpisodes = os
  .route({
    method: 'GET',
    path: '/api/v2/podcasts/{podcastKey}/episodes',
    tags: ['API-v2'],
    description: 'Get podcast episodes',
  })
  .input(type({ podcastKey: type('string'), 'limit?': type('string'), 'offset?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PodcastsPodcastKeyEpisodesCreate = os
  .route({
    method: 'POST',
    path: '/api/v2/podcasts/{podcastKey}/episodes/create',
    tags: ['API-v2'],
    description: 'Create podcast episode',
  })
  .input(type({ podcastKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PodcastsPodcastKeyEpisodesEpisodeKey = os
  .route({
    method: 'GET',
    path: '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
    tags: ['API-v2'],
    description: 'Get podcast episode',
  })
  .input(type({ podcastKey: type('string'), episodeKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2PodcastsPodcastKeyEpisodesEpisodeKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
    tags: ['API-v2'],
    description: 'Update podcast episode',
  })
  .input(type({ podcastKey: type('string'), episodeKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
    tags: ['API-v2'],
    description: 'Delete podcast episode',
  })
  .input(type({ podcastKey: type('string'), episodeKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StationsCountries = os
  .route({
    method: 'GET',
    path: '/api/v2/stations/countries',
    tags: ['API-v2'],
    description:
      'Get the list of Countries that can be used to filter stations in the search stations request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StationsGenres = os
  .route({
    method: 'GET',
    path: '/api/v2/stations/genres',
    tags: ['API-v2'],
    description:
      'Get the list of Genres that can be used to filter stations in the search stations request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StationsLanguages = os
  .route({
    method: 'GET',
    path: '/api/v2/stations/languages',
    tags: ['API-v2'],
    description:
      'Get the list of Languages that can be used to filter stations in the search stations request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StationsList = os
  .route({
    method: 'GET',
    path: '/api/v2/stations/list',
    tags: ['API-v2'],
    description: 'List stations',
  })
  .input(type({ 'page?': type('string'), 'hitsPerPage?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2StationsSearch = os
  .route({
    method: 'POST',
    path: '/api/v2/stations/search',
    tags: ['API-v2'],
    description: 'Search stations',
  })
  .input(StationSearchParamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
