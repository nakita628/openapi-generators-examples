import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Utilities'],
      successDescription: 'Return information about the running Instance.',
    })
    .output(type({ '[string]': 'unknown' })),
  getApi: oc
    .route({
      method: 'GET',
      path: '/__api__',
      tags: ['Utilities'],
      successDescription: 'Return an OpenAPI description of the running instance.',
    })
    .output(type({ '[string]': 'unknown' })),
  getHeartbeat: oc
    .route({
      method: 'GET',
      path: '/__heartbeat__',
      tags: ['Utilities'],
      successDescription: 'Server is working properly.',
    })
    .output(type({ '[string]': 'unknown' })),
  getLbheartbeat: oc
    .route({
      method: 'GET',
      path: '/__lbheartbeat__',
      tags: ['Utilities'],
      successDescription: 'Returned if server is reachable.',
    })
    .output(type({})),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/__version__',
      tags: ['Utilities'],
      successDescription: 'Return the running Instance version information.',
    })
    .output(type({ '[string]': 'unknown' })),
  postBatch: oc
    .route({
      method: 'POST',
      path: '/batch',
      tags: ['Batch'],
      successDescription: 'Return a list of operation responses.',
    })
    .input(
      type({
        'defaults?': type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
          'path?': type('string').and(/^\//),
        }),
        requests: type(
          type({
            'body?': type({ '[string]': 'unknown' }),
            'headers?': type({ '[string]': 'unknown' }),
            'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
            path: type('string').and(/^\//),
          }),
        ).array(),
      }),
    )
    .output(
      type({
        responses: type(
          type({
            'body?': type({ '[string]': 'unknown' }),
            'headers?': type({ '[string]': 'unknown' }),
            path: 'string',
            status: 'number.integer',
          }),
        ).array(),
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
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        '_token?': type('string'),
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': type('string'),
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'collection:schema?': type({ '[string]': 'unknown' }),
            'group:schema?': type({ '[string]': 'unknown' }),
            'record:schema?': type({ '[string]': 'unknown' }),
          }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                type('unknown').allows(value),
            ),
          ),
        ).array(),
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
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        '_token?': type('string'),
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': type('string'),
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type(type({ bucket: 'string', collection: 'string', host: 'string' })).array(),
      }),
    ),
  getBucketsBidCollectionsCidChangeset: oc
    .route({
      method: 'GET',
      path: '/buckets/{bid}/collections/{cid}/changeset',
      tags: ['Collection-changeset'],
    })
    .input(
      type({
        bid: type('string'),
        cid: type('string'),
        '_since?': type('string').and(/^"([0-9]+?)"$/),
        _expected: type('string'),
        '_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bucket?': type('string'),
        'collection?': type('string'),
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
      type({
        bucket_id: type('string'),
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        '_token?': type('string'),
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': type('string'),
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'cache_expires?': 'number.integer',
            'schema?': type({ '[string]': 'unknown' }),
          }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['cache_expires', 'schema'].includes(key) || type('unknown').allows(value),
            ),
          ),
        ).array(),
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
      type({
        bucket_id: type('string'),
        collection_id: type('string'),
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        '_token?': type('string'),
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': type('string'),
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': type(type({ '[string]': 'unknown' })).array() })),
  getBucketsBucketIdCollectionsCollectionIdRecordsId: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}',
      tags: ['Records'],
      successDescription: 'Return the target object.',
    })
    .input(
      type({
        bucket_id: type('string'),
        collection_id: type('string'),
        id: type('string'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type({ '[string]': 'unknown' }),
        'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
      }),
    ),
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
      tags: ['Attachment'],
      successStatus: 201,
    })
    .input(type({ bucket_id: type('string'), collection_id: type('string'), id: type('string') })),
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
      tags: ['Attachment'],
      successStatus: 204,
    })
    .input(type({ bucket_id: type('string'), collection_id: type('string'), id: type('string') })),
  getBucketsBucketIdCollectionsId: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucket_id}/collections/{id}',
      tags: ['Collections'],
      successDescription: 'Return the target object.',
    })
    .input(
      type({
        bucket_id: type('string'),
        id: type('string'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'cache_expires?': 'number.integer',
          'schema?': type({ '[string]': 'unknown' }),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['cache_expires', 'schema'].includes(key) || type('unknown').allows(value),
          ),
        ),
        'permissions?': type({
          'read?': 'string[]',
          'record:create?': 'string[]',
          'write?': 'string[]',
        }),
      }),
    ),
  getBucketsBucketIdGroups: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucket_id}/groups',
      tags: ['Groups'],
      successDescription: 'Return a list of matching objects.',
    })
    .input(
      type({
        bucket_id: type('string'),
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        '_token?': type('string'),
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': type('string'),
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type(
          type({ 'members?': 'string[]' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
            ),
          ),
        ).array(),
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
      type({
        bucket_id: type('string'),
        id: type('string'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type({ 'members?': 'string[]' }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
          ),
        ),
        'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
      }),
    ),
  getBucketsId: oc
    .route({
      method: 'GET',
      path: '/buckets/{id}',
      tags: ['Buckets'],
      successDescription: 'Return the target object.',
    })
    .input(
      type({
        id: type('string'),
        '_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'collection:schema?': type({ '[string]': 'unknown' }),
          'group:schema?': type({ '[string]': 'unknown' }),
          'record:schema?': type({ '[string]': 'unknown' }),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
              type('unknown').allows(value),
          ),
        ),
        'permissions?': type({
          'collection:create?': 'string[]',
          'group:create?': 'string[]',
          'read?': 'string[]',
          'write?': 'string[]',
        }),
      }),
    ),
  getContributeJson: oc
    .route({
      method: 'GET',
      path: '/contribute.json',
      tags: ['Utilities'],
      successDescription: 'Return open source contributing information.',
    })
    .output(type({ '[string]': 'unknown' })),
}
