import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBuckets = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBidCollectionsCidChangeset = os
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
  .output(type({ 'data?': type(type({ '[string]': 'unknown' })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsCollectionIdRecordsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment = os
  .route({
    method: 'POST',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    tags: ['Attachment'],
    successStatus: 201,
  })
  .input(type({ bucket_id: type('string'), collection_id: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    tags: ['Attachment'],
    successStatus: 204,
  })
  .input(type({ bucket_id: type('string'), collection_id: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIdCollectionsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
