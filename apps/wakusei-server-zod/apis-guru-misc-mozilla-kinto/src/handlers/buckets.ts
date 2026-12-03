import { os } from '@orpc/server'
import * as z from 'zod'

export const getBuckets = os
  .route({
    method: 'GET',
    path: '/buckets',
    tags: ['Buckets'],
    successDescription: 'Return a list of matching objects.',
  })
  .input(
    z.object({
      _limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _sort: z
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
      _token: z.string().exactOptional(),
      _since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      id: z.string().exactOptional(),
      last_modified: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .array(
          z
            .looseObject({
              'collection:schema': z.record(z.string(), z.any()).exactOptional(),
              'group:schema': z.record(z.string(), z.any()).exactOptional(),
              'record:schema': z.record(z.string(), z.any()).exactOptional(),
            })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                  z.any().safeParse(value).success,
              ),
            ),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      _limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _sort: z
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
      _token: z.string().exactOptional(),
      _since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      id: z.string().exactOptional(),
      last_modified: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .array(z.object({ bucket: z.string(), collection: z.string(), host: z.string() }))
        .default([])
        .exactOptional(),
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
    z.object({
      bid: z.string(),
      cid: z.string(),
      _since: z
        .string()
        .regex(/^"([0-9]+?)"$/)
        .exactOptional(),
      _expected: z.string(),
      _limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      bucket: z.string().exactOptional(),
      collection: z.string().exactOptional(),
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
    z.object({
      bucket_id: z.string(),
      _limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _sort: z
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
      _token: z.string().exactOptional(),
      _since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      id: z.string().exactOptional(),
      last_modified: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .array(
          z
            .looseObject({
              cache_expires: z.int().exactOptional(),
              schema: z.record(z.string(), z.any()).exactOptional(),
            })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['cache_expires', 'schema'].includes(key) || z.any().safeParse(value).success,
              ),
            ),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      bucket_id: z.string(),
      collection_id: z.string(),
      _limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _sort: z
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
      _token: z.string().exactOptional(),
      _since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      id: z.string().exactOptional(),
      last_modified: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _fields: z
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
  .output(z.object({ data: z.array(z.record(z.string(), z.any())).default([]).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsCollectionIdRecordsId = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}',
    tags: ['Records'],
    successDescription: 'Return the target object.',
  })
  .input(
    z.object({
      bucket_id: z.string(),
      collection_id: z.string(),
      id: z.string(),
      _fields: z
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
  .output(
    z.object({
      data: z.record(z.string(), z.any()).exactOptional(),
      permissions: z
        .object({
          read: z.array(z.string()).exactOptional(),
          write: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment = os
  .route({
    method: 'POST',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    tags: ['Attachment'],
    successStatus: 201,
  })
  .input(z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    tags: ['Attachment'],
    successStatus: 204,
  })
  .input(z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsId = os
  .route({
    method: 'GET',
    path: '/buckets/{bucket_id}/collections/{id}',
    tags: ['Collections'],
    successDescription: 'Return the target object.',
  })
  .input(
    z.object({
      bucket_id: z.string(),
      id: z.string(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .looseObject({
          cache_expires: z.int().exactOptional(),
          schema: z.record(z.string(), z.any()).exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['cache_expires', 'schema'].includes(key) || z.any().safeParse(value).success,
          ),
        )
        .exactOptional(),
      permissions: z
        .object({
          read: z.array(z.string()).exactOptional(),
          'record:create': z.array(z.string()).exactOptional(),
          write: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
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
    z.object({
      bucket_id: z.string(),
      _limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _sort: z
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
      _token: z.string().exactOptional(),
      _since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      id: z.string().exactOptional(),
      last_modified: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        )
        .exactOptional(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .array(
          z
            .looseObject({ members: z.array(z.string()).default([]).exactOptional() })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) => ['members'].includes(key) || z.any().safeParse(value).success,
              ),
            ),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      bucket_id: z.string(),
      id: z.string(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .looseObject({ members: z.array(z.string()).default([]).exactOptional() })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) => ['members'].includes(key) || z.any().safeParse(value).success,
          ),
        )
        .exactOptional(),
      permissions: z
        .object({
          read: z.array(z.string()).exactOptional(),
          write: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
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
    z.object({
      id: z.string(),
      _fields: z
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
  .output(
    z.object({
      data: z
        .looseObject({
          'collection:schema': z.record(z.string(), z.any()).exactOptional(),
          'group:schema': z.record(z.string(), z.any()).exactOptional(),
          'record:schema': z.record(z.string(), z.any()).exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
              z.any().safeParse(value).success,
          ),
        )
        .exactOptional(),
      permissions: z
        .object({
          'collection:create': z.array(z.string()).exactOptional(),
          'group:create': z.array(z.string()).exactOptional(),
          read: z.array(z.string()).exactOptional(),
          write: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
