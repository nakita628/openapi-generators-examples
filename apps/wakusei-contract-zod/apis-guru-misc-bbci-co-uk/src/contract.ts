import { oc } from '@orpc/contract'
import * as z from 'zod'
import { IblSchema } from './components'

export const contract = {
  getAtozLetterProgrammes: oc
    .route({
      method: 'GET',
      path: '/atoz/{letter}/programmes',
      tags: ['A to Z'],
      summary: 'Programmes by initial title character',
      description: 'Get the Programmes whose title begins with the given initial character.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        letter: z.string().regex(/[a-z](0-9)/),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.literal('title'),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Categories'],
      summary: 'Get categories',
      description: 'Get the list of all the categories in TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }))
    .output(IblSchema),
  getCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{category}',
      tags: ['Categories'],
      summary: 'Get sub-categories',
      description: 'Get sub-categories',
      successDescription: 'Default response',
    })
    .input(z.object({ category: z.string(), lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }))
    .output(IblSchema),
  getCategoriesCategoryEpisodes: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/episodes',
      tags: ['Episodes'],
      summary: 'List all the episodes for a category.',
      description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        category: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        sort: z.enum(['recent', 'popular']).exactOptional(),
      }),
    )
    .output(IblSchema),
  getCategoriesCategoryHighlights: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/highlights',
      tags: ['Programmes (TLEOs)'],
      summary: 'List the highlights for a category.',
      description: 'Get the editorial highlights of a given category in TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        category: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema),
  getCategoriesCategoryProgrammes: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/programmes',
      tags: ['Programmes (TLEOs)'],
      summary: 'List all the programmes for a category.',
      description:
        'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        category: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
      }),
    )
    .output(IblSchema),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      tags: ['Channels'],
      summary: 'List all the channels.',
      description: 'Get the list of all the channels TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        region: z.string().exactOptional(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      }),
    )
    .output(IblSchema),
  getChannelsChannelBroadcasts: oc
    .route({
      method: 'GET',
      path: '/channels/{channel}/broadcasts',
      tags: ['Programmes (TLEOs)'],
      summary: 'Get broadcasts by channel',
      description: 'Get broadcasts by channel',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        channel: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()),
        from: z.string().exactOptional(),
      }),
    )
    .output(IblSchema),
  getChannelsChannelHighlights: oc
    .route({
      method: 'GET',
      path: '/channels/{channel}/highlights',
      tags: ['Channels'],
      summary: 'List the highlights for a channel.',
      description: 'Get the editorial highlights of a given channel in TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        channel: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        live: z.stringbool().exactOptional(),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema),
  getChannelsChannelProgrammes: oc
    .route({
      method: 'GET',
      path: '/channels/{channel}/programmes',
      tags: ['Programmes (TLEOs)'],
      summary: 'Get programmes by channel',
      description: 'Get programmes by channel',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        channel: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
      }),
    )
    .output(IblSchema),
  getChannelsChannelScheduleDate: oc
    .route({
      method: 'GET',
      path: '/channels/{channel}/schedule/{date}',
      tags: ['Channels'],
      summary: 'Get schedule by channel',
      description: 'Get schedule by channel',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        channel: z.string(),
        date: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getClipsPid: oc
    .route({
      method: 'GET',
      path: '/clips/{pid}',
      tags: ['Episodes'],
      summary: 'Get Clips',
      description: 'Get Clips',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getEpisodesPid: oc
    .route({
      method: 'GET',
      path: '/episodes/{pid}',
      tags: ['Episodes'],
      summary: 'Episode for a given pid.',
      description: 'Get the episode for a given episode identifier.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema),
  getEpisodesPidNext: oc
    .route({
      method: 'GET',
      path: '/episodes/{pid}/next',
      tags: ['Episodes'],
      summary: 'Get Onward Journey',
      description: 'Get Onward Journey (next programme)',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getEpisodesPidPostrolls: oc
    .route({
      method: 'GET',
      path: '/episodes/{pid}/postrolls',
      tags: ['Episodes'],
      summary: 'Get Follow-ups (post-rolls)',
      description: 'Get Follow-ups (post-rolls)',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getEpisodesPidPrerolls: oc
    .route({
      method: 'GET',
      path: '/episodes/{pid}/prerolls',
      tags: ['Episodes'],
      summary: 'Get Trailers (pre-rolls)',
      description: 'Get Trailers (pre-rolls)',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getEpisodesPidRecommendations: oc
    .route({
      method: 'GET',
      path: '/episodes/{pid}/recommendations',
      tags: ['Episodes'],
      summary: 'Get programme recommendations',
      description: 'Get programme recommendations',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
      }),
    )
    .output(IblSchema),
  getGroupsPopularEpisodes: oc
    .route({
      method: 'GET',
      path: '/groups/popular/episodes',
      tags: ['Episodes'],
      summary: 'Get programmes popular',
      description: 'Get programmes popular',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.string(),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema),
  getGroupsPidEpisodes: oc
    .route({
      method: 'GET',
      path: '/groups/{pid}/episodes',
      tags: ['Episodes'],
      summary: 'Get episodes by group, brand or series',
      description: 'Get episodes by group, brand or series',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.string(),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema),
  getHomeHighlights: oc
    .route({
      method: 'GET',
      path: '/home/highlights',
      tags: ['Programmes (TLEOs)'],
      summary: 'Get programme highlights',
      description: 'Get programme highlights',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema),
  getProgrammesPid: oc
    .route({
      method: 'GET',
      path: '/programmes/{pid}',
      tags: ['Programmes (TLEOs)'],
      summary: 'Programme for a given pid.',
      description: 'Get the programme for a given programme identifier.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
      }),
    )
    .output(IblSchema),
  getProgrammesPidEpisodes: oc
    .route({
      method: 'GET',
      path: '/programmes/{pid}/episodes',
      tags: ['Episodes'],
      summary: 'Child episodes for a given programme pid.',
      description: 'Get the child episodes belonging to a given programme identifier.',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
      }),
    )
    .output(IblSchema),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['Regions'],
      summary: 'List all regions',
      description: 'Get the list of all the regions TV & iPlayer.',
      successDescription: 'Default response',
    })
    .input(z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }))
    .output(IblSchema),
  getSchemaIblJson: oc
    .route({
      method: 'GET',
      path: '/schema/ibl.json',
      tags: ['Metadata'],
      summary: 'Get schema',
      description: 'Get schema',
      successDescription: 'Default response',
    })
    .output(IblSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['Search'],
      summary: 'Search',
      description: 'Search',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        q: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getSearchSuggest: oc
    .route({
      method: 'GET',
      path: '/search-suggest',
      tags: ['Search'],
      summary: 'Search-suggest',
      description: 'Search-suggest',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        q: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['Metadata'],
      summary: 'Get status',
      description:
        'Get the current iPlayer business layer status. This tells the caller the status of the iPlayer data, but not necessarily the overall status of the website. In the future it might include the status of the dependent data services within the BBC.',
      successDescription: 'Default response',
    })
    .output(IblSchema),
  getUserPurchases: oc
    .route({
      method: 'GET',
      path: '/user/purchases',
      tags: ['User'],
      summary: 'Get user store purchases',
      description: 'Get user store purchases',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        identity_cookie: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(IblSchema),
  getUserRecommendations: oc
    .route({
      method: 'GET',
      path: '/user/recommendations',
      tags: ['User'],
      summary: 'Get user store recommendations',
      description: 'Get user store recommendations',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        identity_cookie: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(IblSchema),
  getUserWatching: oc
    .route({
      method: 'GET',
      path: '/user/watching',
      tags: ['User'],
      summary: 'Get user watching',
      description: 'Get user watching',
      successDescription: 'Default response',
    })
    .input(
      z.object({
        identity_cookie: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(IblSchema),
}
