import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      v.partial(
        v.object({
          _limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          _sort: v.array(v.string()),
          _token: v.string(),
          _since: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          _to: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          _before: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          id: v.string(),
          last_modified: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.array(v.string()),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsMonitorCollectionsChangesRecords: t.procedure
    .input(
      v.partial(
        v.object({
          _limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          _sort: v.array(v.string()),
          _token: v.string(),
          _since: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          _to: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          _before: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          id: v.string(),
          last_modified: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.object({
        data: v.optional(
          v.array(v.object({ bucket: v.string(), collection: v.string(), host: v.string() })),
          [],
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBidCollectionsCidChangeset: t.procedure
    .input(
      v.object({
        bid: v.string(),
        cid: v.string(),
        _since: v.optional(v.pipe(v.string(), v.regex(/^"([0-9]+?)"$/))),
        _expected: v.string(),
        _limit: v.optional(v.pipe(v.number(), v.integer())),
        bucket: v.optional(v.string()),
        collection: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollections: t.procedure
    .input(
      v.object({
        bucket_id: v.string(),
        _limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _sort: v.optional(v.array(v.string())),
        _token: v.optional(v.string()),
        _since: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _to: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _before: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        id: v.optional(v.string()),
        last_modified: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _fields: v.optional(v.array(v.string())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecords: t.procedure
    .input(
      v.object({
        bucket_id: v.string(),
        collection_id: v.string(),
        _limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _sort: v.optional(v.array(v.string())),
        _token: v.optional(v.string()),
        _since: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _to: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _before: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        id: v.optional(v.string()),
        last_modified: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.object({ data: v.optional(v.array(v.record(v.string(), v.any())), []) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecordsId: t.procedure
    .input(
      v.object({
        bucket_id: v.string(),
        collection_id: v.string(),
        id: v.string(),
        _fields: v.optional(v.array(v.string())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsId: t.procedure
    .input(
      v.object({ bucket_id: v.string(), id: v.string(), _fields: v.optional(v.array(v.string())) }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroups: t.procedure
    .input(
      v.object({
        bucket_id: v.string(),
        _limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _sort: v.optional(v.array(v.string())),
        _token: v.optional(v.string()),
        _since: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _to: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _before: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        id: v.optional(v.string()),
        last_modified: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        ),
        _fields: v.optional(v.array(v.string())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroupsId: t.procedure
    .input(
      v.object({ bucket_id: v.string(), id: v.string(), _fields: v.optional(v.array(v.string())) }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsId: t.procedure
    .input(v.object({ id: v.string(), _fields: v.optional(v.array(v.string())) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
