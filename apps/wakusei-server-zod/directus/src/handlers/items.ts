import { os } from '@orpc/server'
import * as z from 'zod'
import { MetadataSchema } from '../components'

export const getItemsCollection = os
  .route({
    method: 'GET',
    path: '/items/{collection}',
    tags: ['Items'],
    summary: 'List Items',
    description: 'List the items.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      fields: z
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
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      aggregate: z
        .object({
          count: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          countDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sum: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sumDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avg: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avgDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          min: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          max: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
        })
        .exactOptional(),
      groupBy: z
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
      deep: z.object({}).exactOptional(),
      alias: z.object({}).exactOptional(),
      export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
      version: z.string().exactOptional(),
      backlink: z.stringbool().default(true).exactOptional(),
      meta: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['total_count', 'filter_count'])),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(z.object({})).exactOptional(), meta: MetadataSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsCollection = os
  .route({
    method: 'POST',
    path: '/items/{collection}',
    tags: ['Items'],
    summary: 'Create an Item',
    description: 'Create a new item.',
    successDescription: 'Successful request',
  })
  .input(z.object({ collection: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsCollection = os
  .route({
    method: 'DELETE',
    path: '/items/{collection}',
    tags: ['Items'],
    summary: 'Delete Multiple Items',
    description: 'Delete multiple existing items.',
    successDescription: 'Successful request',
  })
  .input(z.object({ collection: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchItemsCollection = os
  .route({
    method: 'PATCH',
    path: '/items/{collection}',
    tags: ['Items'],
    summary: 'Update Multiple Items',
    description: 'Update multiple items at the same time.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      fields: z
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
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsCollectionId = os
  .route({
    method: 'GET',
    path: '/items/{collection}/{id}',
    tags: ['Items'],
    summary: 'Retrieve an Item',
    description: 'Retrieve a single item by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      id: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Incremental index of the item.', examples: [1] }),
        z
          .string()
          .meta({
            description: 'Unique identifier of the item.',
            examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
      ]),
      fields: z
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
      version: z.string().exactOptional(),
      versionRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ data: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/items/{collection}/{id}',
    tags: ['Items'],
    summary: 'Delete an Item',
    description: 'Delete an existing item.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      id: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Incremental index of the item.', examples: [1] }),
        z
          .string()
          .meta({
            description: 'Unique identifier of the item.',
            examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchItemsCollectionId = os
  .route({
    method: 'PATCH',
    path: '/items/{collection}/{id}',
    tags: ['Items'],
    summary: 'Update an Item',
    description: 'Update an existing item.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      id: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Incremental index of the item.', examples: [1] }),
        z
          .string()
          .meta({
            description: 'Unique identifier of the item.',
            examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
      ]),
      fields: z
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
    }),
  )
  .output(z.object({ data: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
