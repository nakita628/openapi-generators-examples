import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBuckets = os
  .route({
    method: 'GET',
    path: '/buckets',
    tags: ['Buckets'],
    successDescription: 'Return a list of matching objects.',
  })
  .input(
    v.object({
      _limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _sort: v.optional(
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
      _token: v.optional(v.string()),
      _since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      id: v.optional(v.string()),
      last_modified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _fields: v.optional(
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
  .output(
    v.object({
      data: v.optional(
        v.array(
          v.pipe(
            v.partial(
              v.looseObject({
                'collection:schema': v.record(v.string(), v.any()),
                'group:schema': v.record(v.string(), v.any()),
                'record:schema': v.record(v.string(), v.any()),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                  v.safeParse(v.any(), value).success,
              ),
            ),
          ),
        ),
        [],
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsMonitorCollectionsChangesRecords = os
  .route({
    method: 'GET',
    path: '/buckets/monitor/collections/changes/records',
    tags: ['Changess'],
    successDescription: 'Return a list of matching objects.',
  })
  .input(
    v.object({
      _limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _sort: v.optional(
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
      _token: v.optional(v.string()),
      _since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      id: v.optional(v.string()),
      last_modified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _fields: v.optional(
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
  .output(
    v.object({
      data: v.optional(
        v.array(v.object({ bucket: v.string(), collection: v.string(), host: v.string() })),
        [],
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBidCollectionsCidChangeset = os
  .route({
    method: 'GET',
    path: '/buckets/{bid}/collections/{cid}/changeset',
    tags: ['Collection-changeset'],
  })
  .input(
    v.object({
      bid: v.string(),
      cid: v.string(),
      _since: v.optional(v.pipe(v.string(), v.regex(/^"([0-9]+?)"$/))),
      _expected: v.string(),
      _limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      bucket: v.optional(v.string()),
      collection: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollections = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/collections',
    tags: ['Collections'],
    successDescription: 'Return a list of matching objects.',
  })
  .input(
    v.object({
      bucket_id: v.string(),
      _limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _sort: v.optional(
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
      _token: v.optional(v.string()),
      _since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      id: v.optional(v.string()),
      last_modified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _fields: v.optional(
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
  .output(
    v.object({
      data: v.optional(
        v.array(
          v.pipe(
            v.partial(
              v.looseObject({
                cache_expires: v.pipe(v.number(), v.integer()),
                schema: v.record(v.string(), v.any()),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['cache_expires', 'schema'].includes(key) || v.safeParse(v.any(), value).success,
              ),
            ),
          ),
        ),
        [],
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsCollectionIdRecords = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records',
    tags: ['Records'],
    successDescription: 'Return a list of matching objects.',
  })
  .input(
    v.object({
      bucket_id: v.string(),
      collection_id: v.string(),
      _limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _sort: v.optional(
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
      _token: v.optional(v.string()),
      _since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      id: v.optional(v.string()),
      last_modified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _fields: v.optional(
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
  .output(v.object({ data: v.optional(v.array(v.record(v.string(), v.any())), []) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsCollectionIdRecordsId = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}',
    tags: ['Records'],
    successDescription: 'Return the target object.',
  })
  .input(
    v.object({
      bucket_id: v.string(),
      collection_id: v.string(),
      id: v.string(),
      _fields: v.optional(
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
  .output(
    v.partial(
      v.object({
        data: v.record(v.string(), v.any()),
        permissions: v.partial(v.object({ read: v.array(v.string()), write: v.array(v.string()) })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment = os
  .route({
    method: 'POST',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    tags: ['Attachment'],
    successStatus: 201,
  })
  .input(v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    tags: ['Attachment'],
    successStatus: 204,
  })
  .input(v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsId = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/collections/{id}',
    tags: ['Collections'],
    successDescription: 'Return the target object.',
  })
  .input(
    v.object({
      bucket_id: v.string(),
      id: v.string(),
      _fields: v.optional(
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
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.partial(
            v.looseObject({
              cache_expires: v.pipe(v.number(), v.integer()),
              schema: v.record(v.string(), v.any()),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['cache_expires', 'schema'].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
        permissions: v.partial(
          v.object({
            read: v.array(v.string()),
            'record:create': v.array(v.string()),
            write: v.array(v.string()),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdGroups = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/groups',
    tags: ['Groups'],
    successDescription: 'Return a list of matching objects.',
  })
  .input(
    v.object({
      bucket_id: v.string(),
      _limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _sort: v.optional(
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
      _token: v.optional(v.string()),
      _since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      id: v.optional(v.string()),
      last_modified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
      ),
      _fields: v.optional(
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
  .output(
    v.object({
      data: v.optional(
        v.array(
          v.pipe(
            v.looseObject({ members: v.optional(v.array(v.string()), []) }),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) => ['members'].includes(key) || v.safeParse(v.any(), value).success,
              ),
            ),
          ),
        ),
        [],
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdGroupsId = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/groups/{id}',
    tags: ['Groups'],
    successDescription: 'Return the target object.',
  })
  .input(
    v.object({
      bucket_id: v.string(),
      id: v.string(),
      _fields: v.optional(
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
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.looseObject({ members: v.optional(v.array(v.string()), []) }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) => ['members'].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
        permissions: v.partial(v.object({ read: v.array(v.string()), write: v.array(v.string()) })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsId = os
  .route({
    method: 'GET',
    path: '/buckets/{id}',
    tags: ['Buckets'],
    successDescription: 'Return the target object.',
  })
  .input(
    v.object({
      id: v.string(),
      _fields: v.optional(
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
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.partial(
            v.looseObject({
              'collection:schema': v.record(v.string(), v.any()),
              'group:schema': v.record(v.string(), v.any()),
              'record:schema': v.record(v.string(), v.any()),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                v.safeParse(v.any(), value).success,
            ),
          ),
        ),
        permissions: v.partial(
          v.object({
            'collection:create': v.array(v.string()),
            'group:create': v.array(v.string()),
            read: v.array(v.string()),
            write: v.array(v.string()),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
