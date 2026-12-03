import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        sort: z.literal('scheduled_start').exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        availability: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('available')),
          )
          .exactOptional(),
        descendants_of: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        media_set: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        territory: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['uk', 'nonuk', 'world'])),
          )
          .exactOptional(),
        debug: z.stringbool().exactOptional(),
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
      z.object({
        sort: z.literal('start_date').exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('titles')),
          )
          .exactOptional(),
        authority: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        descendants_of: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        end_from: z.iso.datetime({ offset: true }).exactOptional(),
        end_to: z.iso.datetime({ offset: true }).exactOptional(),
        format: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        item: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        people: z.string().exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        schedule_day: z.iso.date().exactOptional(),
        schedule_day_from: z.iso.date().exactOptional(),
        schedule_day_to: z.iso.date().exactOptional(),
        service_master_brand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start_from: z.iso.datetime({ offset: true }).exactOptional(),
        start_to: z.iso.datetime({ offset: true }).exactOptional(),
        version: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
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
      z.object({
        sort: z.literal('pid').exactOptional(),
        sort_direction: z.literal('descending').exactOptional(),
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alternate_images', 'group_for', 'images', 'related_links'])),
          )
          .exactOptional(),
        for_descendants_of: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        for_programme: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        group: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        group_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['collection', 'franchise', 'gallery', 'season'])),
          )
          .exactOptional(),
        member: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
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
      z.object({
        sort: z.enum(['group_position', 'pid']).exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        group: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        image_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['standard', 'podcast', 'store', 'portrait', 'letterbox'])),
          )
          .exactOptional(),
        is_alternate_image_for: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        is_image_for: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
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
      z.object({
        sort: z.literal('pid').exactOptional(),
        sort_direction: z.literal('descending').exactOptional(),
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['contributions', 'images', 'offset', 'play_event'])),
          )
          .exactOptional(),
        authority: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        id_type: z.string().exactOptional(),
        item_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['chapter', 'highlight', 'music', 'speech', 'other'])),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        people: z.string().exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        programme: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        q: z.string().exactOptional(),
        segment_event: z.string().exactOptional(),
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
      z.object({
        sort: z.literal('mid').exactOptional(),
        sort_direction: z.literal('ascending').exactOptional(),
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('images')),
          )
          .exactOptional(),
        mid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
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
      z.object({
        authority: z.string().exactOptional(),
        has_external_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['true', 'false'])),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        id_type: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        programme: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        q: z.string().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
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
      z.object({
        sort: z
          .enum([
            'group_position',
            'pid',
            'position',
            'promotion',
            'release_date',
            'relevance',
            'scheduled_start',
            'strict_title',
            'title',
            'tree',
          ])
          .exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        audio_described: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['true', 'false'])),
          )
          .exactOptional(),
        availability: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['available', 'pending'])),
          )
          .exactOptional(),
        availability_entity_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['episode', 'clip'])),
          )
          .exactOptional(),
        availability_from: z.iso.datetime({ offset: true }).exactOptional(),
        availability_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ondemand', 'webcast', 'simulcast'])),
          )
          .exactOptional(),
        children_of: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        descendants_of: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        duration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['short', 'medium', 'long'])),
          )
          .exactOptional(),
        entity_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['brand', 'series', 'episode', 'clip'])),
          )
          .exactOptional(),
        format: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        group: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        initial_letter: z.string().length(1).exactOptional(),
        initial_letter_end: z.string().length(1).exactOptional(),
        initial_letter_start: z.string().length(1).exactOptional(),
        initial_letter_strict: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().length(1)),
          )
          .exactOptional(),
        item: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        master_brand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        media_set: z.string().exactOptional(),
        media_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['audio', 'audio_video'])),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        payment_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['free', 'bbcstore', 'uscansvod'])),
          )
          .exactOptional(),
        people: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        promoted_for: z.string().exactOptional(),
        q: z.string().exactOptional(),
        signed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['exclusive', 'inclusive', 'exclude'])),
          )
          .exactOptional(),
        tag_name: z.string().exactOptional(),
        tag_scheme: z.string().exactOptional(),
        tleo: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['true', 'false'])),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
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
      z.object({
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('related_links')),
          )
          .exactOptional(),
        context: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        promoted_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        promoted_for: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('current')),
          )
          .exactOptional(),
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
      z.object({
        sort: z.literal('start_date').exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        mixin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ancestor_titles', 'images', 'titles'])),
          )
          .exactOptional(),
        authority: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        descendants_of: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        end_from: z.iso.datetime({ offset: true }).exactOptional(),
        end_to: z.iso.datetime({ offset: true }).exactOptional(),
        format: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        group: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        id_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        item: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        people: z.string().exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        repeat: z.stringbool().exactOptional(),
        schedule_day: z.iso.date().exactOptional(),
        schedule_day_from: z.iso.date().exactOptional(),
        schedule_day_to: z.iso.date().exactOptional(),
        service_master_brand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start_from: z.iso.datetime({ offset: true }).exactOptional(),
        start_to: z.iso.datetime({ offset: true }).exactOptional(),
        version: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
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
      z.object({
        end_from: z.iso.datetime({ offset: true }).exactOptional(),
        end_to: z.iso.datetime({ offset: true }).exactOptional(),
        mid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        service_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Interactive',
                'Local Radio',
                'Master Brand Only',
                'National Radio',
                'On Demand',
                'Regional Radio',
                'Simulcast',
                'TV',
                'Web Only',
                'Webcast',
              ]),
            ),
          )
          .exactOptional(),
        sid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start_from: z.iso.datetime({ offset: true }).exactOptional(),
        start_to: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
    .input(z.object({ mbid: z.string() }))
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
    .input(z.object({ pid: z.string() }))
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
      z.object({
        availability: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('available')),
          )
          .exactOptional(),
        descendants_of: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        media_set: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(10)
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        partner_pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8)
                .default('s0000001'),
            ),
          )
          .exactOptional(),
        payment_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['free', 'bbcstore', 'uscansvod'])),
          )
          .exactOptional(),
        pid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
                .min(8),
            ),
          )
          .exactOptional(),
        embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
      }),
    )
    .output(NitroSchema),
}
