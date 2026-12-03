import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { NitroSchema } from './components'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['schema'],
    summary: 'Get API definition',
    description: 'Get API definition',
    successDescription: 'Metadata response',
  }),
  getAvailabilities: oc
    .route({
      method: 'GET',
      path: '/availabilities',
      tags: ['feeds'],
      summary: 'Discover details of on-demand availability for programmes and their versions',
      description: 'Discover details of on-demand availability for programmes and their versions',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'scheduled_start'"),
        'sort_direction?': type("'ascending' | 'descending'"),
        'availability?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'available'[]"),
        'descendants_of?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'media_set?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'territory?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'uk' | 'nonuk' | 'world'").array(),
        ),
        'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(NitroSchema),
  getBroadcasts: oc
    .route({
      method: 'GET',
      path: '/broadcasts',
      tags: ['feeds'],
      summary: 'Build schedules and find metadata for TV and radio broadcasts',
      description:
        'Fetch metadata about linear Broadcasts and Services, allowing the generation of Television and Radio schedules and other datasets for broadcast items. Use /schedules instead of this feed as it is more efficient. Broadcasts will be deprecated in the future.',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'start_date'"),
        'sort_direction?': type("'ascending' | 'descending'"),
        'mixin?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'titles'[]"),
        'authority?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'descendants_of?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'end_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'format?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'genre?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'item?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'people?': type('string'),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'q?': type('string'),
        'schedule_day?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'schedule_day_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'schedule_day_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'service_master_brand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sid?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'version?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
      }),
    )
    .output(NitroSchema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['feeds'],
      summary: 'Find metadata for curated groups: seasons, collections, galleries or franchises',
      description:
        'Long-lived curated collections of programmes and more, including Collections, Seasons, Franchises and Galleries',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'pid'"),
        'sort_direction?': type("'descending'"),
        'mixin?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alternate_images' | 'group_for' | 'images' | 'related_links'").array(),
        ),
        'for_descendants_of?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'for_programme?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'group?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'group_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'collection' | 'franchise' | 'gallery' | 'season'").array(),
        ),
        'member?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'q?': type('string'),
        'embargoed?': type("'include' | 'exclude' | 'only'"),
      }),
    )
    .output(NitroSchema),
  getImages: oc
    .route({
      method: 'GET',
      path: '/images',
      tags: ['feeds'],
      summary: 'Find metadata for images',
      description: 'Find metadata for images, particularly those in galleries',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'group_position' | 'pid'"),
        'sort_direction?': type("'ascending' | 'descending'"),
        'group?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'image_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'standard' | 'podcast' | 'store' | 'portrait' | 'letterbox'").array(),
        ),
        'is_alternate_image_for?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'is_image_for?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'q?': type('string'),
        'embargoed?': type("'include' | 'exclude' | 'only'"),
      }),
    )
    .output(NitroSchema),
  getItems: oc
    .route({
      method: 'GET',
      path: '/items',
      tags: ['feeds'],
      summary: 'Look inside programmes to find segments: chapters, tracks and more',
      description: 'Look inside programmes to find segments: chapters, tracks and more',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'pid'"),
        'sort_direction?': type("'descending'"),
        'mixin?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'contributions' | 'images' | 'offset' | 'play_event'").array(),
        ),
        'authority?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id_type?': type('string'),
        'item_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'chapter' | 'highlight' | 'music' | 'speech' | 'other'").array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'people?': type('string'),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'programme?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'q?': type('string'),
        'segment_event?': type('string'),
      }),
    )
    .output(NitroSchema),
  getMasterBrands: oc
    .route({
      method: 'GET',
      path: '/master_brands',
      tags: ['feeds'],
      summary: 'List all Master Brands',
      description: 'List all Master Brands',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'mid'"),
        'sort_direction?': type("'ascending'"),
        'mixin?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'images'[]"),
        'mid?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'q?': type('string'),
      }),
    )
    .output(NitroSchema),
  getPeople: oc
    .route({
      method: 'GET',
      path: '/people',
      tags: ['feeds'],
      summary: 'Find the people behind and in programmes: cast, crew, guests and more',
      description:
        'The People feed allows you to search for the people and groups that contribute to programmes. This is the starting point for cast and crew credits, as well as finding contributors using external IDs (such as Wikipedia URLs)',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'authority?': type('string'),
        'has_external_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'true' | 'false'").array(),
        ),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id_type?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'programme?': type('string'),
        'q?': type('string'),
      }),
    )
    .output(NitroSchema),
  getPips: oc
    .route({
      method: 'GET',
      path: '/pips',
      tags: ['feeds'],
      summary: 'Look inside pips entities',
      description: 'Look inside pips entities',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'q?': type('string'),
      }),
    )
    .output(NitroSchema),
  getProgrammeDetails: oc
    .route({
      method: 'GET',
      path: '/programme_details',
      tags: ['feeds'],
      summary: 'Exposes programme information for a single pid',
      description: 'Exposes programme information for a single pid',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_pid?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'pid?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    )
    .output(NitroSchema),
  getProgrammes: oc
    .route({
      method: 'GET',
      path: '/programmes',
      tags: ['feeds'],
      summary: 'Start here for programmes metadata: Brands, Series, Episodes and Clips',
      description:
        'Fetch metadata about Programmes (brands, series, episodes, clips). By applying different filter restrictions this feed can be used in many ways, for example to retrieve all series belonging to a brand, all the episodes and/or clips for a specific series, or any TLEO objects for a masterbrand. Other filters permit restricting to specific formats and/or genres, and you can request specific versions (for example Signed or Audio-Described). Parameters may be combined in any way suitable for your application.',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type(
          "'group_position' | 'pid' | 'position' | 'promotion' | 'release_date' | 'relevance' | 'scheduled_start' | 'strict_title' | 'title' | 'tree'",
        ),
        'sort_direction?': type("'ascending' | 'descending'"),
        'mixin?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'alternate_images',
              'ancestor_titles',
              'availability',
              'available_simulcasts',
              'available_versions',
              'available_webcasts',
              'contributions',
              'duration',
              'genre_groupings',
              'genre_groups',
              'images',
              'is_embeddable',
              'previous_next',
              'programme_type',
              'related_links',
              'titles',
              'versions_availability',
            ),
          ).array(),
        ),
        'audio_described?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'true' | 'false'").array(),
        ),
        'availability?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'available' | 'pending'").array(),
        ),
        'availability_entity_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'episode' | 'clip'").array(),
        ),
        'availability_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'availability_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ondemand' | 'webcast' | 'simulcast'").array(),
        ),
        'children_of?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'descendants_of?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'duration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'short' | 'medium' | 'long'").array(),
        ),
        'entity_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'brand' | 'series' | 'episode' | 'clip'").array(),
        ),
        'format?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'genre?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'group?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'initial_letter?': type('string').narrow(
          (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
        ),
        'initial_letter_end?': type('string').narrow(
          (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
        ),
        'initial_letter_start?': type('string').narrow(
          (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
        ),
        'initial_letter_strict?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
            ),
          ).array(),
        ),
        'item?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'master_brand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'media_set?': type('string'),
        'media_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'audio' | 'audio_video'").array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'payment_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'free' | 'bbcstore' | 'uscansvod'").array(),
        ),
        'people?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'promoted_for?': type('string'),
        'q?': type('string'),
        'signed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'exclusive' | 'inclusive' | 'exclude'").array(),
        ),
        'tag_name?': type('string'),
        'tag_scheme?': type('string'),
        'tleo?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'true' | 'false'").array(),
        ),
        'version?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'embargoed?': type("'include' | 'exclude' | 'only'"),
      }),
    )
    .output(NitroSchema),
  getPromotions: oc
    .route({
      method: 'GET',
      path: '/promotions',
      tags: ['feeds'],
      summary: 'Discover metadata for content promotions',
      description:
        'Details of short-term editorially curated "promotions", for instance those programmes featured on iPlayer today',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'mixin?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'related_links'[]"),
        'context?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'promoted_by?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'promoted_for?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'q?': type('string'),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'current'[]"),
      }),
    )
    .output(NitroSchema),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      tags: ['feeds'],
      summary: 'Build schedules and find metadata for TV and radio broadcasts and webcasts',
      description: 'Dates, Times, Schedules: when and where are programmes being shown?',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'sort?': type("'start_date'"),
        'sort_direction?': type("'ascending' | 'descending'"),
        'mixin?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ancestor_titles' | 'images' | 'titles'").array(),
        ),
        'authority?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'descendants_of?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'end_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'format?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'genre?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'group?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id_type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'item?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'people?': type('string'),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'q?': type('string'),
        'repeat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'schedule_day?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'schedule_day_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'schedule_day_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'service_master_brand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sid?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'version?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
      }),
    )
    .output(NitroSchema),
  getSchema: oc.route({
    method: 'GET',
    path: '/schema',
    tags: ['schema'],
    summary: 'Get Schema definition',
    description: 'Get Schema definition',
    successDescription: 'Metadata response',
  }),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      tags: ['feeds'],
      summary: 'Information about the linear services used for broadcast transmissions',
      description:
        'The services feed exposes the linear broadcast "services" from PIPs. These are the actual services which broadcast programmes (eg bbc_one_oxford is the service for BBC One in Oxford).',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'end_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mid?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'q?': type('string'),
        'service_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Interactive' | 'Local Radio' | 'Master Brand Only' | 'National Radio' | 'On Demand' | 'Regional Radio' | 'Simulcast' | 'TV' | 'Web Only' | 'Webcast'",
          ).array(),
        ),
        'sid?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(NitroSchema),
  getV1BrandsPid: oc
    .route({
      method: 'GET',
      path: '/v1/brands/{pid}',
      tags: ['Raw'],
      summary: 'Get raw brand',
      description: 'Get raw brand',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1BrandsPidFranchises: oc
    .route({
      method: 'GET',
      path: '/v1/brands/{pid}/franchises/',
      tags: ['Raw'],
      summary: 'Get raw brand franchise',
      description: 'Get raw brand franchises',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1EpisodesPid: oc
    .route({
      method: 'GET',
      path: '/v1/episodes/{pid}',
      tags: ['Raw'],
      summary: 'Get raw episode',
      description: 'Get raw episode',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1EpisodesPidAncestors: oc
    .route({
      method: 'GET',
      path: '/v1/episodes/{pid}/ancestors/',
      tags: ['Raw'],
      summary: 'Get raw ancestors',
      description: 'Get raw ancestors',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1EpisodesPidFormats: oc
    .route({
      method: 'GET',
      path: '/v1/episodes/{pid}/formats/',
      tags: ['Raw'],
      summary: 'Get raw formats',
      description: 'Get raw formats',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1EpisodesPidGenreGroups: oc
    .route({
      method: 'GET',
      path: '/v1/episodes/{pid}/genre_groups/',
      tags: ['Raw'],
      summary: 'Get raw genre groups',
      description: 'Get raw genre groups',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1ImagesPid: oc
    .route({
      method: 'GET',
      path: '/v1/images/{pid}',
      tags: ['Raw'],
      summary: 'Get raw image',
      description: 'Get raw image',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getV1MasterBrandsMbid: oc
    .route({
      method: 'GET',
      path: '/v1/master_brands/{mbid}',
      tags: ['Raw'],
      summary: 'Get raw masterbrand',
      description: 'Get raw masterbrand',
      successDescription: 'Nitro response',
    })
    .input(type({ mbid: type('string') }))
    .output(NitroSchema),
  getV1PromotionsPid: oc
    .route({
      method: 'GET',
      path: '/v1/promotions/{pid}',
      tags: ['Raw'],
      summary: 'Get raw promotion',
      description: 'Get raw promotion',
      successDescription: 'Nitro response',
    })
    .input(type({ pid: type('string') }))
    .output(NitroSchema),
  getVersions: oc
    .route({
      method: 'GET',
      path: '/versions',
      tags: ['feeds'],
      summary: 'Metadata on editorial programme versions: original, signed, audio-described, etc',
      description:
        'The versions feed exposes editorial "Versions" of programmes. These are concepts used to capture different presentations of an overall programme: for example, versions of a programme may include one with sign language, one with audio description, one edited for content and more. Versions are also important to understand for broadcasts: a linear broadcast or an ondemand is always of a specific version, not merely of a programme.',
      successDescription: 'Nitro response',
    })
    .input(
      type({
        'availability?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'available'[]"),
        'descendants_of?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'media_set?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'partner_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'partner_pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'payment_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'free' | 'bbcstore' | 'uscansvod'").array(),
        ),
        'pid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
          ).array(),
        ),
        'embargoed?': type("'include' | 'exclude' | 'only'"),
      }),
    )
    .output(NitroSchema),
}
