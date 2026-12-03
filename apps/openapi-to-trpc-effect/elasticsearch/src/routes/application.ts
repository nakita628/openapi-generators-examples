import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema })))
    .output(Schema.toStandardSchemaV1(SearchApplicationTypesSearchApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationSearchApplicationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          indices: Schema.Array(TypesIndexNameSchema).annotate({
            description: 'Indices that are part of the Search Application.',
          }),
          analytics_collection_name: Schema.optionalKey(
            TypesNameSchema.annotate({
              description: 'Analytics collection associated to the Search Application.',
            }),
          ),
          template: Schema.optionalKey(
            SearchApplicationTypesSearchApplicationTemplateSchema.annotate({
              description: 'Search template to use on search operations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationSearchApplicationName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalyticsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.Array(TypesNameSchema) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, SearchApplicationTypesAnalyticsCollectionSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAnalyticsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationAnalyticsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalytics: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, SearchApplicationTypesAnalyticsCollectionSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          results: Schema.Array(SearchApplicationTypesSearchApplicationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationAnalyticsCollectionNameEventEventType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: TypesNameSchema,
          event_type: SearchApplicationTypesEventTypeSchema,
          debug: Schema.optionalKey(Schema.Boolean),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accepted: Schema.Boolean, event: Schema.optionalKey(Schema.Struct({})) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameRenderQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          params: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplicationNameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Query parameters specific to this request, which will override any defaults specified in the template.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Query parameters specific to this request, which will override any defaults specified in the template.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
