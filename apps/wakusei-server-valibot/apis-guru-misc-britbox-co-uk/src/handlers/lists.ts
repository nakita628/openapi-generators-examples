import { os } from '@orpc/server'
import * as v from 'valibot'
import { ItemListSchema } from '../components'

export const getLists = os
  .route({
    method: 'GET',
    path: '/lists',
    tags: ['content'],
    description: 'Returns an array of item lists with their first page of content resolved.',
    successDescription: 'The array of item lists requested.',
  })
  .input(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
      ),
      max_rating: v.optional(v.string()),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
      item_type: v.optional(
        v.picklist([
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ]),
      ),
      device: v.optional(v.optional(v.string(), 'web_browser')),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(v.array(ItemListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsId = os
  .route({
    method: 'GET',
    path: '/lists/{id}',
    tags: ['content'],
    description: 'Returns a list of items under the specified item list',
    successDescription: 'The list of items requested.',
  })
  .input(
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
      ),
      max_rating: v.optional(v.string()),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
      param: v.optional(v.string()),
      item_type: v.optional(
        v.picklist([
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ]),
      ),
      device: v.optional(v.optional(v.string(), 'web_browser')),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(ItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
