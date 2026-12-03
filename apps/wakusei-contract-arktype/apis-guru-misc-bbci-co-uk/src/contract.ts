import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        letter: type('string').and(/[a-z](0-9)/),
        rights: type("'mobile' | 'tv' | 'web'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        sort: type("'title'"),
        sort_direction: type("'asc' | 'desc'"),
        availability: type("'all' | 'available'"),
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
    .input(type({ lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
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
    .input(type({ category: type('string'), lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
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
      type({
        category: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'recent' | 'popular'"),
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
      type({
        category: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        'mixin?': type("'live' | 'promotions'"),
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
      type({
        category: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    .input(type({ 'region?': type('string'), lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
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
      type({
        channel: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        'mixin?': type("'live' | 'promotions'"),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'from?': type('string'),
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
      type({
        channel: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        'live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mixin?': type("'live' | 'promotions'"),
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
      type({
        channel: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        channel: type('string'),
        date: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        'mixin?': type("'live' | 'promotions'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        rights: type("'mobile' | 'tv' | 'web'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        sort: type('string'),
        sort_direction: type("'asc' | 'desc'"),
        availability: type("'all' | 'available'"),
        'mixin?': type("'live' | 'promotions'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        sort: type('string'),
        sort_direction: type("'asc' | 'desc'"),
        availability: type("'all' | 'available'"),
        'mixin?': type("'live' | 'promotions'"),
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
      type({
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        'mixin?': type("'live' | 'promotions'"),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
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
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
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
    .input(type({ lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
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
      type({
        q: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        q: type('string'),
        lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
        rights: type("'mobile' | 'tv' | 'web'"),
        availability: type("'all' | 'available'"),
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
      type({
        identity_cookie: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        identity_cookie: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        identity_cookie: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(IblSchema),
}
