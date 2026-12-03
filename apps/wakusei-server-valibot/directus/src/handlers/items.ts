import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      collection: v.string(),
      fields: v.optional(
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
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      aggregate: v.optional(
        v.partial(
          v.object({
            count: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            countDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sum: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sumDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avg: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avgDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            min: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            max: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          }),
        ),
      ),
      groupBy: v.optional(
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
      deep: v.optional(v.object({})),
      alias: v.optional(v.object({})),
      export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      version: v.optional(v.string()),
      backlink: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      meta: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['total_count', 'filter_count'])),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(v.object({})), meta: MetadataSchema })))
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
  .input(v.object({ collection: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ collection: v.string() }))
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
    v.object({
      collection: v.string(),
      fields: v.optional(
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
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(v.object({})) })))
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
    v.object({
      collection: v.string(),
      id: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Incremental index of the item.'),
          v.metadata({ examples: [1] }),
        ),
        v.pipe(
          v.string(),
          v.description('Unique identifier of the item.'),
          v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        ),
      ]),
      fields: v.optional(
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
      version: v.optional(v.string()),
      versionRaw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.object({}) })))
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
    v.object({
      collection: v.string(),
      id: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Incremental index of the item.'),
          v.metadata({ examples: [1] }),
        ),
        v.pipe(
          v.string(),
          v.description('Unique identifier of the item.'),
          v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        ),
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
    v.object({
      collection: v.string(),
      id: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Incremental index of the item.'),
          v.metadata({ examples: [1] }),
        ),
        v.pipe(
          v.string(),
          v.description('Unique identifier of the item.'),
          v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        ),
      ]),
      fields: v.optional(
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
    }),
  )
  .output(v.partial(v.object({ data: v.object({}) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
