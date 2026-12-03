import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        letter: v.pipe(v.string(), v.regex(/[a-z](0-9)/)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
        sort: v.literal('title'),
        sort_direction: v.picklist(['asc', 'desc']),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
    .input(v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }))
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
    .input(v.object({ category: v.string(), lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }))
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
      v.object({
        category: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort: v.optional(v.picklist(['recent', 'popular'])),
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
      v.object({
        category: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
      v.object({
        category: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.object({
        region: v.optional(v.string()),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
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
      v.object({
        channel: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        from: v.optional(v.string()),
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
      v.object({
        channel: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
      v.object({
        channel: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.object({
        channel: v.string(),
        date: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.object({
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
        sort: v.string(),
        sort_direction: v.picklist(['asc', 'desc']),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
        sort: v.string(),
        sort_direction: v.picklist(['asc', 'desc']),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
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
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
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
    .input(v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }))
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
      v.object({
        q: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        q: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
      v.object({
        identity_cookie: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        identity_cookie: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        identity_cookie: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(IblSchema),
}
