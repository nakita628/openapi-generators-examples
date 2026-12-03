import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _sort: Schema.optionalKey(Schema.Array(Schema.String)),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _to: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _before: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                'collection:schema': Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown),
                ),
                'group:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                'record:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                    Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsMonitorCollectionsChangesRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _sort: Schema.optionalKey(Schema.Array(Schema.String)),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _to: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _before: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              bucket: Schema.String,
              collection: Schema.String,
              host: Schema.String,
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBidCollectionsCidChangeset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bid: Schema.String,
          cid: Schema.String,
          _since: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$/))),
          _expected: Schema.String,
          _limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bucket: Schema.optionalKey(Schema.String),
          collection: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          _limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _sort: Schema.optionalKey(Schema.Array(Schema.String)),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _to: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _before: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                cache_expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['cache_expires', 'schema'].includes(key) ||
                    Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          _limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _sort: Schema.optionalKey(Schema.Array(Schema.String)),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _to: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _before: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecordsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          id: Schema.String,
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          permissions: Schema.optionalKey(
            Schema.Struct({
              read: Schema.optionalKey(Schema.Array(Schema.String)),
              write: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          id: Schema.String,
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cache_expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['cache_expires', 'schema'].includes(key) ||
                    Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                ),
              ),
            ),
          ),
          permissions: Schema.optionalKey(
            Schema.Struct({
              read: Schema.optionalKey(Schema.Array(Schema.String)),
              'record:create': Schema.optionalKey(Schema.Array(Schema.String)),
              write: Schema.optionalKey(Schema.Array(Schema.String)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          _limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _sort: Schema.optionalKey(Schema.Array(Schema.String)),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _to: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _before: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          ),
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                members: Schema.Array(Schema.String).pipe(
                  Schema.withDecodingDefault(Effect.succeed([])),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['members'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          id: Schema.String,
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.StructWithRest(
            Schema.Struct({
              members: Schema.Array(Schema.String).pipe(
                Schema.withDecodingDefault(Effect.succeed([])),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['members'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
              ),
            ),
          ),
          permissions: Schema.optionalKey(
            Schema.Struct({
              read: Schema.optionalKey(Schema.Array(Schema.String)),
              write: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          _fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                'collection:schema': Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown),
                ),
                'group:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                'record:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                    Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                ),
              ),
            ),
          ),
          permissions: Schema.optionalKey(
            Schema.Struct({
              'collection:create': Schema.optionalKey(Schema.Array(Schema.String)),
              'group:create': Schema.optionalKey(Schema.Array(Schema.String)),
              read: Schema.optionalKey(Schema.Array(Schema.String)),
              write: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
