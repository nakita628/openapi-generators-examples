import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Utilities'],
      successDescription: 'Return information about the running Instance.',
    })
    .output(v.record(v.string(), v.any())),
  getApi: oc
    .route({
      method: 'GET',
      path: '/__api__',
      tags: ['Utilities'],
      successDescription: 'Return an OpenAPI description of the running instance.',
    })
    .output(v.record(v.string(), v.any())),
  getHeartbeat: oc
    .route({
      method: 'GET',
      path: '/__heartbeat__',
      tags: ['Utilities'],
      successDescription: 'Server is working properly.',
    })
    .output(v.record(v.string(), v.any())),
  getLbheartbeat: oc
    .route({
      method: 'GET',
      path: '/__lbheartbeat__',
      tags: ['Utilities'],
      successDescription: 'Returned if server is reachable.',
    })
    .output(v.object({})),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/__version__',
      tags: ['Utilities'],
      successDescription: 'Return the running Instance version information.',
    })
    .output(v.record(v.string(), v.any())),
  postBatch: oc
    .route({
      method: 'POST',
      path: '/batch',
      tags: ['Batch'],
      successDescription: 'Return a list of operation responses.',
    })
    .input(
      v.object({
        defaults: v.optional(
          v.partial(
            v.object({
              body: v.record(v.string(), v.any()),
              headers: v.record(v.string(), v.any()),
              method: v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
              path: v.pipe(v.string(), v.regex(/^\//)),
            }),
          ),
        ),
        requests: v.array(
          v.object({
            body: v.optional(v.record(v.string(), v.any())),
            headers: v.optional(v.record(v.string(), v.any())),
            method: v.optional(
              v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            ),
            path: v.pipe(v.string(), v.regex(/^\//)),
          }),
        ),
      }),
    )
    .output(
      v.object({
        responses: v.array(
          v.object({
            body: v.optional(v.record(v.string(), v.any())),
            headers: v.optional(v.record(v.string(), v.any())),
            path: v.string(),
            status: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
  getBuckets: oc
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
    ),
  getBucketsMonitorCollectionsChangesRecords: oc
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
    ),
  getBucketsBidCollectionsCidChangeset: oc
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
    ),
  getBucketsBucketIdCollections: oc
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
                    ['cache_expires', 'schema'].includes(key) ||
                    v.safeParse(v.any(), value).success,
                ),
              ),
            ),
          ),
          [],
        ),
      }),
    ),
  getBucketsBucketIdCollectionsCollectionIdRecords: oc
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
    .output(v.object({ data: v.optional(v.array(v.record(v.string(), v.any())), []) })),
  getBucketsBucketIdCollectionsCollectionIdRecordsId: oc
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
          permissions: v.partial(
            v.object({ read: v.array(v.string()), write: v.array(v.string()) }),
          ),
        }),
      ),
    ),
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
      tags: ['Attachment'],
      successStatus: 201,
    })
    .input(v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() })),
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
      tags: ['Attachment'],
      successStatus: 204,
    })
    .input(v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() })),
  getBucketsBucketIdCollectionsId: oc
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
    ),
  getBucketsBucketIdGroups: oc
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
                  ([key, value]) =>
                    ['members'].includes(key) || v.safeParse(v.any(), value).success,
                ),
              ),
            ),
          ),
          [],
        ),
      }),
    ),
  getBucketsBucketIdGroupsId: oc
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
          permissions: v.partial(
            v.object({ read: v.array(v.string()), write: v.array(v.string()) }),
          ),
        }),
      ),
    ),
  getBucketsId: oc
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
    ),
  getContributeJson: oc
    .route({
      method: 'GET',
      path: '/contribute.json',
      tags: ['Utilities'],
      successDescription: 'Return open source contributing information.',
    })
    .output(v.record(v.string(), v.any())),
}
