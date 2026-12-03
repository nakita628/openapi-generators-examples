import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BestPodcastsResponseSchema,
  CuratedListFullSchema,
  DeletePodcastResponseSchema,
  EpisodeFullSchema,
  EpisodeSimpleSchema,
  GetCuratedPodcastsResponseSchema,
  GetEpisodeRecommendationsResponseSchema,
  GetEpisodesInBatchResponseSchema,
  GetGenresResponseSchema,
  GetLanguagesResponseSchema,
  GetPodcastRecommendationsResponseSchema,
  GetPodcastsInBatchResponseSchema,
  GetRegionsResponseSchema,
  PlaylistResponseSchema,
  PlaylistsResponseSchema,
  PodcastAudienceResponseSchema,
  PodcastFullSchema,
  PodcastMinimumRssSchema,
  RelatedSearchesResponseSchema,
  RssFieldSchema,
  SearchResponseSchema,
  SpellCheckResponseSchema,
  SubmitPodcastResponseSchema,
  TrendingSearchesResponseSchema,
  TypeaheadResponseSchema,
} from './components'

export const contract = {
  getBestPodcasts: oc
    .route({
      method: 'GET',
      path: '/best_podcasts',
      tags: ['Directory API'],
      summary: 'Fetch a list of best podcasts by genre',
      description:
        'Get a list of curated best podcasts by genre,\nwhich are curated by Listen Notes staffs based on various signals from the Internet, e.g.,\ntop charts on other podcast platforms, recommendations from mainstream media,\nuser activities on listennotes.com...\nYou can get the genre ids from `GET /genres` endpoint.\nThis endpoint returns same data as https://www.listennotes.com/best-podcasts/\n',
    })
    .input(
      v.object({
        genre_id: v.optional(v.pipe(v.string(), v.metadata({ examples: [93] }))),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        region: v.optional(v.pipe(v.optional(v.string(), 'us'), v.metadata({ examples: ['us'] }))),
        publisher_region: v.optional(v.string()),
        language: v.optional(v.string()),
        sort: v.optional(
          v.optional(
            v.picklist([
              'recent_added_first',
              'oldest_added_first',
              'recent_published_first',
              'oldest_published_first',
              'listen_score',
            ]),
            'recent_added_first',
          ),
        ),
        safe_mode: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
      }),
    )
    .output(BestPodcastsResponseSchema),
  getCuratedPodcasts: oc
    .route({
      method: 'GET',
      path: '/curated_podcasts',
      tags: ['Directory API'],
      summary: 'Fetch curated lists of podcasts',
      description:
        "A bunch of curated lists from online media. For each list, you'll get basic info of up to 5 podcasts. To get detailed meta data of all podcasts in a specific list, you need to use `GET /curated_podcasts/{id}`. We add new curated lists to the database on a daily basis.\n",
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(GetCuratedPodcastsResponseSchema),
  getCuratedPodcastsId: oc
    .route({
      method: 'GET',
      path: '/curated_podcasts/{id}',
      tags: ['Directory API'],
      summary: 'Fetch a curated list of podcasts by id',
      description:
        'Get detailed meta data of all podcasts in a specific curated list.\nThis endpoint returns same data as https://www.listennotes.com/curated-podcasts/\n',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['SDFKduyJ47r'] })) }))
    .output(CuratedListFullSchema),
  postEpisodes: oc
    .route({
      method: 'POST',
      path: '/episodes',
      tags: ['Directory API'],
      summary: 'Batch fetch basic meta data for episodes',
      description:
        'Batch fetch basic meta data for up to 10 episodes. This endpoint could be used to implement custom playlists for individual episodes. For detailed meta data of an individual episode, you need to use `GET /episodes/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
    })
    .output(GetEpisodesInBatchResponseSchema),
  getEpisodesId: oc
    .route({
      method: 'GET',
      path: '/episodes/{id}',
      tags: ['Directory API'],
      summary: 'Fetch detailed meta data for an episode by id',
      description: 'Fetch detailed meta data for a specific episode.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['6b6d65930c5a4f71b254465871fed370'] })),
        show_transcript: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [1], default: 0 }),
          ),
        ),
      }),
    )
    .output(EpisodeFullSchema),
  getEpisodesIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/episodes/{id}/recommendations',
      tags: ['Directory API'],
      summary: 'Fetch recommendations for an episode',
      description: 'Fetch up to 8 episode recommendations based on the given episode id.',
    })
    .input(
      v.object({
        id: v.string(),
        safe_mode: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
      }),
    )
    .output(GetEpisodeRecommendationsResponseSchema),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/genres',
      tags: ['Directory API'],
      summary: 'Fetch a list of podcast genres',
      description:
        'Get a list of podcast genres that are supported in Listen Notes.\nThe genre id can be passed to other endpoints as a parameter to get podcasts in a specific genre,\ne.g., `GET /best_podcasts`, `GET /search`...\nYou may want to cache the list of genres on the client side.\n',
    })
    .input(
      v.object({
        top_level_only: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [1], default: 0 }),
          ),
        ),
      }),
    )
    .output(GetGenresResponseSchema),
  getJustListen: oc
    .route({
      method: 'GET',
      path: '/just_listen',
      tags: ['Directory API'],
      summary: 'Fetch a random podcast episode',
      description: 'Recently published episodes are more likely to be fetched. Good luck!',
    })
    .output(EpisodeSimpleSchema),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['Directory API'],
      summary: 'Fetch a list of supported languages for podcasts',
      description:
        'Get a list of languages that are supported in Listen Notes database. You can use the language string as query parameter in `GET /search`.\n',
    })
    .output(GetLanguagesResponseSchema),
  getPlaylists: oc
    .route({
      method: 'GET',
      path: '/playlists',
      tags: ['Playlist API'],
      summary: 'Fetch a list of your playlists.',
      description:
        'This endpoint returns same data as listennotes.com/listen under your account.\nYou can use the **page** parameter to do pagination and fetch more playlists.\n',
    })
    .input(
      v.object({
        sort: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'recent_added_first',
                'oldest_added_first',
                'name_a_to_z',
                'name_z_to_a',
              ]),
              'recent_added_first',
            ),
            v.metadata({ examples: ['recent_added_first'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
      }),
    )
    .output(PlaylistsResponseSchema),
  getPlaylistsId: oc
    .route({
      method: 'GET',
      path: '/playlists/{id}',
      tags: ['Playlist API'],
      summary: "Fetch a playlist's info and items (i.e., episodes or podcasts).",
      description:
        'A playlist can be an episode list (i.e., all items are episodes) or a podcast list (i.e., all items are podcasts),\nwhich is essentially the same as those created via listennotes.com/listen/.\nThis endpoint fetches a list of items (i.e., episodes or podcasts) in the playlist.\nYou can use the **last_pub_date_ms** parameter to do pagination and fetch more items.\nA playlist can be **public** (discoverable on ListenNotes.com),\n**unlisted** (accessible to anyone who knows the playlist id),\nor **private** (accessible to its owner).\nYou can fetch all playlists created by you, and **public** / **unlisted** playlists created by others.\n',
    })
    .input(
      v.object({
        id: v.string(),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['episode_list', 'podcast_list']), 'episode_list'),
            v.metadata({ examples: ['episode_list'] }),
          ),
        ),
        last_timestamp_ms: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'recent_added_first',
                'oldest_added_first',
                'recent_published_first',
                'oldest_published_first',
              ]),
              'recent_added_first',
            ),
            v.metadata({ examples: ['recent_added_first'] }),
          ),
        ),
      }),
    )
    .output(PlaylistResponseSchema),
  postPodcasts: oc
    .route({
      method: 'POST',
      path: '/podcasts',
      tags: ['Directory API'],
      summary: 'Batch fetch basic meta data for podcasts',
      description:
        'Batch fetch basic meta data for up to 10 podcasts.\nThis endpoint could be used to build something like OPML import,\nallowing users to import a bunch of podcasts via rss urls.\nFor detailed meta data (including episodes) of an individual podcast, you need to use `GET /podcasts/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
    })
    .output(GetPodcastsInBatchResponseSchema),
  postPodcastsSubmit: oc
    .route({
      method: 'POST',
      path: '/podcasts/submit',
      tags: ['Podcaster API'],
      summary: 'Submit a podcast to Listen Notes database',
      description:
        'Podcast hosting services can use this endpoint to help your users directly submit a new podcast to Listen Notes database. If the podcast doesn\'t exist in the database, "status" in the response will be "in review", and we\'ll review it within 12 hours. If the podcast exists, "status" in the response will be "found". If this submission is rejected, "status" in the response will be "rejected". You can use `POST /podcasts` to check if multiple podcasts exist in the database. If you want to get a notification once the podcast is accepted, you can either specify the "email" parameter or configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
    })
    .output(SubmitPodcastResponseSchema),
  getPodcastsId: oc
    .route({
      method: 'GET',
      path: '/podcasts/{id}',
      tags: ['Directory API'],
      summary: 'Fetch detailed meta data and episodes for a podcast by id',
      description:
        'Fetch detailed meta data and episodes for a specific podcast (up to 10 episodes each time).\nYou can use the **next_episode_pub_date** parameter to do pagination and fetch more episodes.\n',
    })
    .input(
      v.object({
        id: v.string(),
        next_episode_pub_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.optional(v.picklist(['recent_first', 'oldest_first']), 'recent_first')),
      }),
    )
    .output(PodcastFullSchema),
  deletePodcastsId: oc
    .route({
      method: 'DELETE',
      path: '/podcasts/{id}',
      tags: ['Podcaster API'],
      summary: 'Request to delete a podcast',
      description:
        'Podcast hosting services can use this endpoint to streamline the process of podcast deletion on behave of their users (podcasters). We will review the deletion request within 12 hours. If the podcast is already deleted, the "status" field in the response will be "deleted". Otherwise, the status field will be "in review". If you want to get a notification once the podcast is deleted, you can configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
    })
    .input(v.object({ id: v.string(), reason: v.optional(v.string()) }))
    .output(DeletePodcastResponseSchema),
  getPodcastsIdAudience: oc
    .route({
      method: 'GET',
      path: '/podcasts/{id}/audience',
      tags: ['Insights API'],
      summary: 'Fetch audience demographics for a podcast',
      description:
        'Fetch audience demographics for a podcast - 1) directly measured on the Listen Notes platform; 2) only supports audience breakdown by regions for now; 3) not every podcast has data.',
    })
    .input(v.object({ id: v.string() }))
    .output(PodcastAudienceResponseSchema),
  getPodcastsIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/podcasts/{id}/recommendations',
      tags: ['Directory API'],
      summary: 'Fetch recommendations for a podcast',
      description: 'Fetch up to 8 podcast recommendations based on the given podcast id.',
    })
    .input(
      v.object({
        id: v.string(),
        safe_mode: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
      }),
    )
    .output(GetPodcastRecommendationsResponseSchema),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['Directory API'],
      summary: 'Fetch a list of supported countries/regions for best podcasts',
      description:
        'It returns a dictionary of country codes (e.g., us, gb...) & country names (United States, United Kingdom...). The country code is used in the query parameter **region** of `GET /best_podcasts`.\n',
    })
    .output(GetRegionsResponseSchema),
  getRelatedSearches: oc
    .route({
      method: 'GET',
      path: '/related_searches',
      tags: ['Search API'],
      summary: 'Fetch related search terms',
      description:
        'Suggest related search terms. The results are more comprehensive than from `GET /typeahead`. This endpoint is available only in the PRO/ENTERPRISE plan.',
    })
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrande'] })) }))
    .output(RelatedSearchesResponseSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['Search API'],
      summary: 'Full-text search',
      description:
        'Full-text search on episodes, podcasts, or curated lists of podcasts.\nUse the `offset` parameter to paginate through search results.\nThe FREE plan allows to see up to 30 search results (or `offset` < 30) per query.\nThe PRO plan allows to see up to 300 search results (or `offset` < 300) per query.\nThe ENTERPRISE plan allows to see up to 10,000 search results (or `offset` < 10000) per query.\n',
    })
    .input(
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
        sort_by_date: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['episode', 'podcast', 'curated']), 'episode'),
            v.metadata({ examples: ['episode'] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        len_min: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [10], default: 0 }),
          ),
        ),
        len_max: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [30] }),
          ),
        ),
        episode_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        episode_count_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        update_freq_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        update_freq_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        genre_ids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['68,82'] }))),
        published_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1580172454000] }),
          ),
        ),
        published_after: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        only_in: v.optional(
          v.pipe(
            v.optional(v.string(), 'title,description,author,audio'),
            v.metadata({ examples: ['title,description'] }),
          ),
        ),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['English'] }))),
        region: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        ocid: v.optional(v.string()),
        ncid: v.optional(v.string()),
        safe_mode: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        unique_podcasts: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
      }),
    )
    .output(SearchResponseSchema),
  getSpellcheck: oc
    .route({
      method: 'GET',
      path: '/spellcheck',
      tags: ['Search API'],
      summary: 'Spell check on a search term',
      description:
        'Suggest a list of words that correct the spelling errors of a search term. This endpoint is available only in the PRO/ENTERPRISE plan.',
    })
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrand stok'] })) }))
    .output(SpellCheckResponseSchema),
  getTrendingSearches: oc
    .route({
      method: 'GET',
      path: '/trending_searches',
      tags: ['Search API'],
      summary: 'Fetch trending search terms',
      description: 'Fetch up to 10 most recent trending search terms on the Listen Notes platform.',
    })
    .output(TrendingSearchesResponseSchema),
  getTypeahead: oc
    .route({
      method: 'GET',
      path: '/typeahead',
      tags: ['Search API'],
      summary: 'Typeahead search',
      description: 'Suggest search terms, podcast genres, and podcasts.',
    })
    .input(
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
        show_podcasts: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [1], default: 0 }),
          ),
        ),
        show_genres: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [1], default: 0 }),
          ),
        ),
        safe_mode: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
      }),
    )
    .output(TypeaheadResponseSchema),
  postPodcastDeleted: oc
    .route({
      method: 'POST',
      path: '/podcastDeleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(PodcastMinimumRssSchema),
  postPodcastsSubmitAccepted: oc
    .route({
      method: 'POST',
      path: '/podcastsSubmitAccepted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(PodcastMinimumRssSchema),
  postPodcastsSubmitRejected: oc
    .route({
      method: 'POST',
      path: '/podcastsSubmitRejected',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(v.partial(v.object({ podcast: v.partial(v.object({ rss: RssFieldSchema })) }))),
}
