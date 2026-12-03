import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalSearchResponseBodySchema,
  SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema,
  SearchApplicationTypesAnalyticsCollectionSchema,
  SearchApplicationTypesEventTypeSchema,
  SearchApplicationTypesSearchApplicationSchema,
  SearchApplicationTypesSearchApplicationTemplateSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const applicationRouter = t.router({
  getApplicationSearchApplicationName: t.procedure
    .input(v.object({ name: TypesNameSchema }))
    .output(SearchApplicationTypesSearchApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationSearchApplicationName: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        create: v.optional(v.boolean(), false),
        indices: v.pipe(
          v.array(TypesIndexNameSchema),
          v.description('Indices that are part of the Search Application.'),
        ),
        analytics_collection_name: v.optional(
          v.pipe(
            TypesNameSchema,
            v.description('Analytics collection associated to the Search Application.'),
          ),
        ),
        template: v.optional(
          v.pipe(
            SearchApplicationTypesSearchApplicationTemplateSchema,
            v.description('Search template to use on search operations.'),
          ),
        ),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationSearchApplicationName: t.procedure
    .input(v.object({ name: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalyticsName: t.procedure
    .input(v.object({ name: v.array(TypesNameSchema) }))
    .output(v.record(v.string(), SearchApplicationTypesAnalyticsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAnalyticsName: t.procedure
    .input(v.object({ name: TypesNameSchema }))
    .output(SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationAnalyticsName: t.procedure
    .input(v.object({ name: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalytics: t.procedure
    .output(v.record(v.string(), SearchApplicationTypesAnalyticsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplication: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        results: v.array(SearchApplicationTypesSearchApplicationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationAnalyticsCollectionNameEventEventType: t.procedure
    .input(
      v.object({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
        debug: v.optional(v.boolean()),
        body: v.object({}),
      }),
    )
    .output(v.object({ accepted: v.boolean(), event: v.optional(v.object({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameRenderQuery: t.procedure
    .input(
      v.object({ name: TypesNameSchema, params: v.optional(v.record(v.string(), v.object({}))) }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplicationNameSearch: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        typed_keys: v.optional(v.boolean(), false),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Query parameters specific to this request, which will override any defaults specified in the template.',
            ),
          ),
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameSearch: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        typed_keys: v.optional(v.boolean(), false),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Query parameters specific to this request, which will override any defaults specified in the template.',
            ),
          ),
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
