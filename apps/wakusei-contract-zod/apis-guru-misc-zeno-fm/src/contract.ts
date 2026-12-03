import { oc } from '@orpc/contract'
import * as z from 'zod'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from './components'

export const contract = {
  getApiV2PodcastsCategories: oc.route({
    method: 'GET',
    path: '/api/v2/podcasts/categories',
    tags: ['API-v2'],
    description:
      'Get the list of Categories that can be used to filter podcasts in the search podcasts request',
  }),
  getApiV2PodcastsCountries: oc.route({
    method: 'GET',
    path: '/api/v2/podcasts/countries',
    tags: ['API-v2'],
    description:
      'Get the list of Countries that can be used to filter podcasts in the search podcasts request',
  }),
  postApiV2PodcastsCreate: oc.route({
    method: 'POST',
    path: '/api/v2/podcasts/create',
    tags: ['API-v2'],
    description: 'Create podcast',
  }),
  getApiV2PodcastsLanguages: oc.route({
    method: 'GET',
    path: '/api/v2/podcasts/languages',
    tags: ['API-v2'],
    description:
      'Get the list of Languages that can be used to filter podcasts in the search podcasts request',
  }),
  postApiV2PodcastsSearch: oc
    .route({
      method: 'POST',
      path: '/api/v2/podcasts/search',
      tags: ['API-v2'],
      description: 'Search podcasts',
    })
    .input(PodcastSearchParamsSchema),
  getApiV2PodcastsPodcastKey: oc
    .route({
      method: 'GET',
      path: '/api/v2/podcasts/{podcastKey}',
      tags: ['API-v2'],
      description: 'Get podcast',
    })
    .input(z.object({ podcastKey: z.string() })),
  putApiV2PodcastsPodcastKey: oc
    .route({
      method: 'PUT',
      path: '/api/v2/podcasts/{podcastKey}',
      tags: ['API-v2'],
      description: 'Update podcast',
    })
    .input(z.object({ podcastKey: z.string() })),
  deleteApiV2PodcastsPodcastKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/podcasts/{podcastKey}',
      tags: ['API-v2'],
      description: 'Delete podcast',
    })
    .input(z.object({ podcastKey: z.string() })),
  getApiV2PodcastsPodcastKeyEpisodes: oc
    .route({
      method: 'GET',
      path: '/api/v2/podcasts/{podcastKey}/episodes',
      tags: ['API-v2'],
      description: 'Get podcast episodes',
    })
    .input(
      z.object({
        podcastKey: z.string(),
        limit: z.string().default('10').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
  postApiV2PodcastsPodcastKeyEpisodesCreate: oc
    .route({
      method: 'POST',
      path: '/api/v2/podcasts/{podcastKey}/episodes/create',
      tags: ['API-v2'],
      description: 'Create podcast episode',
    })
    .input(z.object({ podcastKey: z.string() })),
  getApiV2PodcastsPodcastKeyEpisodesEpisodeKey: oc
    .route({
      method: 'GET',
      path: '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
      tags: ['API-v2'],
      description: 'Get podcast episode',
    })
    .input(z.object({ podcastKey: z.string(), episodeKey: z.string() })),
  putApiV2PodcastsPodcastKeyEpisodesEpisodeKey: oc
    .route({
      method: 'PUT',
      path: '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
      tags: ['API-v2'],
      description: 'Update podcast episode',
    })
    .input(z.object({ podcastKey: z.string(), episodeKey: z.string() })),
  deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
      tags: ['API-v2'],
      description: 'Delete podcast episode',
    })
    .input(z.object({ podcastKey: z.string(), episodeKey: z.string() })),
  getApiV2StationsCountries: oc.route({
    method: 'GET',
    path: '/api/v2/stations/countries',
    tags: ['API-v2'],
    description:
      'Get the list of Countries that can be used to filter stations in the search stations request',
  }),
  getApiV2StationsGenres: oc.route({
    method: 'GET',
    path: '/api/v2/stations/genres',
    tags: ['API-v2'],
    description:
      'Get the list of Genres that can be used to filter stations in the search stations request',
  }),
  getApiV2StationsLanguages: oc.route({
    method: 'GET',
    path: '/api/v2/stations/languages',
    tags: ['API-v2'],
    description:
      'Get the list of Languages that can be used to filter stations in the search stations request',
  }),
  getApiV2StationsList: oc
    .route({
      method: 'GET',
      path: '/api/v2/stations/list',
      tags: ['API-v2'],
      description: 'List stations',
    })
    .input(
      z.object({
        page: z.string().default('1').exactOptional(),
        hitsPerPage: z.string().default('10').exactOptional(),
      }),
    ),
  postApiV2StationsSearch: oc
    .route({
      method: 'POST',
      path: '/api/v2/stations/search',
      tags: ['API-v2'],
      description: 'Search stations',
    })
    .input(StationSearchParamsSchema),
}
