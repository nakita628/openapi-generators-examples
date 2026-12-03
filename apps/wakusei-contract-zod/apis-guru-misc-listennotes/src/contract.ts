import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        genre_id: z
          .string()
          .meta({ examples: [93] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        region: z
          .string()
          .default('us')
          .meta({ examples: ['us'] })
          .exactOptional(),
        publisher_region: z.string().exactOptional(),
        language: z.string().exactOptional(),
        sort: z
          .enum([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
            'listen_score',
          ])
          .default('recent_added_first')
          .exactOptional(),
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ id: z.string().meta({ examples: ['SDFKduyJ47r'] }) }))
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
      z.object({
        id: z.string().meta({ examples: ['6b6d65930c5a4f71b254465871fed370'] }),
        show_transcript: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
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
      z.object({
        top_level_only: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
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
      z.object({
        sort: z
          .enum(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a'])
          .default('recent_added_first')
          .meta({ examples: ['recent_added_first'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        type: z
          .enum(['episode_list', 'podcast_list'])
          .default('episode_list')
          .meta({ examples: ['episode_list'] })
          .exactOptional(),
        last_timestamp_ms: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        sort: z
          .enum([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
          ])
          .default('recent_added_first')
          .meta({ examples: ['recent_added_first'] })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        next_episode_pub_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['recent_first', 'oldest_first']).default('recent_first').exactOptional(),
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
    .input(z.object({ id: z.string(), reason: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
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
    .input(z.object({ q: z.string().meta({ examples: ['evergrande'] }) }))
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
      z.object({
        q: z.string().meta({ examples: ['star wars'] }),
        sort_by_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        type: z
          .enum(['episode', 'podcast', 'curated'])
          .default('episode')
          .meta({ examples: ['episode'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        len_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        len_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [30] })
          .exactOptional(),
        episode_count_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        episode_count_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        update_freq_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        update_freq_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        genre_ids: z
          .string()
          .meta({ examples: ['68,82'] })
          .exactOptional(),
        published_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1580172454000] })
          .exactOptional(),
        published_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        only_in: z
          .string()
          .default('title,description,author,audio')
          .meta({ examples: ['title,description'] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['English'] })
          .exactOptional(),
        region: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        ocid: z.string().exactOptional(),
        ncid: z.string().exactOptional(),
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        unique_podcasts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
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
    .input(z.object({ q: z.string().meta({ examples: ['evergrand stok'] }) }))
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
      z.object({
        q: z.string().meta({ examples: ['star wars'] }),
        show_podcasts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        show_genres: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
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
    .input(
      z.object({ podcast: z.object({ rss: RssFieldSchema.exactOptional() }).exactOptional() }),
    ),
}
