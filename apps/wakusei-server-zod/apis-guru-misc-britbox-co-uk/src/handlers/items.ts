import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ItemDetailSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
} from '../components'

export const getItemsId = os
  .route({
    method: 'GET',
    path: '/items/{id}',
    tags: ['content'],
    description: 'Returns the details of an item with the specified id.',
    successDescription: 'The item requested',
  })
  .input(
    z.object({
      id: z.string(),
      max_rating: z.string().exactOptional(),
      expand: z.enum(['all', 'children', 'ancestors', 'parent']).exactOptional(),
      select_season: z.enum(['first', 'latest']).exactOptional(),
      use_custom_id: z.stringbool().exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(ItemDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsIdChildren = os
  .route({
    method: 'GET',
    path: '/items/{id}/children',
    tags: ['content'],
    description:
      'Returns the List of child summary items under an item.\n\nIf the item is a Season then the children will be episodes and ordered by episode number.\n\nIf the item is a Show then the children will be Seasons and ordered by season number.\n\nReturns 404 if no children found.\n',
    successDescription: 'The list of items requested.',
  })
  .input(
    z.object({
      id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(12)
        .exactOptional(),
      max_rating: z.string().exactOptional(),
      order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(ItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsIdRelated = os
  .route({
    method: 'GET',
    path: '/items/{id}/related',
    tags: ['content'],
    description:
      'Returns the list of items related to the parent item.\n\nNote for now, due to the size of the list being unknown, only a single page will be returned.\n',
    successDescription: 'The list of items requested.',
  })
  .input(
    z.object({
      id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(12)
        .exactOptional(),
      max_rating: z.string().exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(ItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsIdVideos = os
  .route({
    method: 'GET',
    path: '/items/{id}/videos',
    tags: ['content'],
    description:
      'Get the free / public video files associated with an item given maximum resolution,\ndevice type and one or more delivery types.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
    successDescription:
      'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
  })
  .input(
    z.object({
      id: z.string(),
      delivery: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['stream', 'progressive', 'download'])),
        ),
      ),
      resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
      formats: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])),
          ),
        )
        .exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(z.array(MediaFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdNext = os
  .route({
    method: 'GET',
    path: '/items/{itemId}/next',
    tags: ['content'],
    description:
      'Identical to GET /account/profile/items/{itemId}/next route but for users\nthat are not logged in i.e. this endpoint does not require authorisation\n',
    successDescription: 'The detail of the next item to play.',
  })
  .input(
    z.object({
      itemId: z.string(),
      max_rating: z.string().exactOptional(),
      expand: z.enum(['parent', 'ancestors']).exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(NextPlaybackItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
