import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonStringOrStringArraySchema,
  CommonWriteResponseBaseSchema,
  CoreSearchSearchResultJsonValueSchema,
  LtrCommonAcknowledgedResponseSchema,
  LtrCommonCacheStatsResponseSchema,
  LtrCommonListStoresResponseSchema,
  LtrCommonStoreExistsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ltrRouter = t.router({
  getLtr: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonListStoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtr: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtr: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrCachestats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonCacheStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrClearcache: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrFeature: t.procedure
    .input(
      v.object({
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        prefix: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrFeatureset: t.procedure
    .input(
      v.object({
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        prefix: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrFeaturesetNameAddfeatures: t.procedure
    .input(
      v.object({
        name: v.string(),
        merge: v.optional(v.boolean(), false),
        routing: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrFeaturesetNameAddfeaturesQuery: t.procedure
    .input(
      v.object({
        name: v.string(),
        query: v.string(),
        merge: v.optional(v.boolean(), false),
        routing: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrFeaturesetNameCreatemodel: t.procedure
    .input(
      v.object({
        name: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrModel: t.procedure
    .input(
      v.object({
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        prefix: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrModelId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrModelId: t.procedure
    .input(
      v.object({
        id: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrModelId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStore: t.procedure
    .input(
      v.object({
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonStoreExistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrStore: t.procedure
    .input(
      v.object({
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrStore: t.procedure
    .input(
      v.object({
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrStoreClearcache: t.procedure
    .input(
      v.object({
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStoreFeature: t.procedure
    .input(
      v.object({
        store: v.string(),
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        prefix: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStoreFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrStoreFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrStoreFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrStoreFeatureId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStoreFeatureset: t.procedure
    .input(
      v.object({
        store: v.string(),
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        prefix: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStoreFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrStoreFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrStoreFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrStoreFeaturesetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrStoreFeaturesetNameAddfeatures: t.procedure
    .input(
      v.object({
        name: v.string(),
        store: v.string(),
        merge: v.optional(v.boolean(), false),
        routing: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrStoreFeaturesetNameAddfeaturesQuery: t.procedure
    .input(
      v.object({
        name: v.string(),
        query: v.string(),
        store: v.string(),
        merge: v.optional(v.boolean(), false),
        routing: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLtrStoreFeaturesetNameCreatemodel: t.procedure
    .input(
      v.object({
        name: v.string(),
        store: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStoreModel: t.procedure
    .input(
      v.object({
        store: v.string(),
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        prefix: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLtrStoreModelId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLtrStoreModelId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        routing: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLtrStoreModelId: t.procedure
    .input(
      v.object({
        id: v.string(),
        store: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
