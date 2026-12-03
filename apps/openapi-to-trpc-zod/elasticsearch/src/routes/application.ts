import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ name: TypesNameSchema }))
    .output(SearchApplicationTypesSearchApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationSearchApplicationName: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        create: z.boolean().default(false).exactOptional(),
        indices: z
          .array(TypesIndexNameSchema)
          .meta({ description: 'Indices that are part of the Search Application.' }),
        analytics_collection_name: TypesNameSchema.meta({
          description: 'Analytics collection associated to the Search Application.',
        }).exactOptional(),
        template: SearchApplicationTypesSearchApplicationTemplateSchema.meta({
          description: 'Search template to use on search operations.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationSearchApplicationName: t.procedure
    .input(z.object({ name: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalyticsName: t.procedure
    .input(z.object({ name: z.array(TypesNameSchema) }))
    .output(z.record(z.string(), SearchApplicationTypesAnalyticsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAnalyticsName: t.procedure
    .input(z.object({ name: TypesNameSchema }))
    .output(SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationAnalyticsName: t.procedure
    .input(z.object({ name: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalytics: t.procedure
    .output(z.record(z.string(), SearchApplicationTypesAnalyticsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplication: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        results: z.array(SearchApplicationTypesSearchApplicationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationAnalyticsCollectionNameEventEventType: t.procedure
    .input(
      z.object({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
        debug: z.boolean().exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.object({ accepted: z.boolean(), event: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameRenderQuery: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        params: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplicationNameSearch: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        typed_keys: z.boolean().default(false).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Query parameters specific to this request, which will override any defaults specified in the template.',
          })
          .exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameSearch: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        typed_keys: z.boolean().default(false).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Query parameters specific to this request, which will override any defaults specified in the template.',
          })
          .exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
