import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      z.object({
        _limit: z.int().min(0).max(9223372036854776000).exactOptional(),
        _sort: z.array(z.string()).exactOptional(),
        _token: z.string().exactOptional(),
        _since: z.int().min(0).max(9223372036854776000).exactOptional(),
        _to: z.int().min(0).max(9223372036854776000).exactOptional(),
        _before: z.int().min(0).max(9223372036854776000).exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z.int().min(0).max(9223372036854776000).exactOptional(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsMonitorCollectionsChangesRecords: t.procedure
    .input(
      z.object({
        _limit: z.int().min(0).max(9223372036854776000).exactOptional(),
        _sort: z.array(z.string()).exactOptional(),
        _token: z.string().exactOptional(),
        _since: z.int().min(0).max(9223372036854776000).exactOptional(),
        _to: z.int().min(0).max(9223372036854776000).exactOptional(),
        _before: z.int().min(0).max(9223372036854776000).exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z.int().min(0).max(9223372036854776000).exactOptional(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBidCollectionsCidChangeset: t.procedure
    .input(
      z.object({
        bid: z.string(),
        cid: z.string(),
        _since: z
          .string()
          .regex(/^"([0-9]+?)"$/)
          .exactOptional(),
        _expected: z.string(),
        _limit: z.int().exactOptional(),
        bucket: z.string().exactOptional(),
        collection: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollections: t.procedure
    .input(
      z.object({
        bucket_id: z.string(),
        _limit: z.int().min(0).max(9223372036854776000).exactOptional(),
        _sort: z.array(z.string()).exactOptional(),
        _token: z.string().exactOptional(),
        _since: z.int().min(0).max(9223372036854776000).exactOptional(),
        _to: z.int().min(0).max(9223372036854776000).exactOptional(),
        _before: z.int().min(0).max(9223372036854776000).exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z.int().min(0).max(9223372036854776000).exactOptional(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecords: t.procedure
    .input(
      z.object({
        bucket_id: z.string(),
        collection_id: z.string(),
        _limit: z.int().min(0).max(9223372036854776000).exactOptional(),
        _sort: z.array(z.string()).exactOptional(),
        _token: z.string().exactOptional(),
        _since: z.int().min(0).max(9223372036854776000).exactOptional(),
        _to: z.int().min(0).max(9223372036854776000).exactOptional(),
        _before: z.int().min(0).max(9223372036854776000).exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z.int().min(0).max(9223372036854776000).exactOptional(),
        _fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(z.record(z.string(), z.any())).default([]).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecordsId: t.procedure
    .input(
      z.object({
        bucket_id: z.string(),
        collection_id: z.string(),
        id: z.string(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsId: t.procedure
    .input(
      z.object({
        bucket_id: z.string(),
        id: z.string(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroups: t.procedure
    .input(
      z.object({
        bucket_id: z.string(),
        _limit: z.int().min(0).max(9223372036854776000).exactOptional(),
        _sort: z.array(z.string()).exactOptional(),
        _token: z.string().exactOptional(),
        _since: z.int().min(0).max(9223372036854776000).exactOptional(),
        _to: z.int().min(0).max(9223372036854776000).exactOptional(),
        _before: z.int().min(0).max(9223372036854776000).exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z.int().min(0).max(9223372036854776000).exactOptional(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroupsId: t.procedure
    .input(
      z.object({
        bucket_id: z.string(),
        id: z.string(),
        _fields: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsId: t.procedure
    .input(z.object({ id: z.string(), _fields: z.array(z.string()).exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
