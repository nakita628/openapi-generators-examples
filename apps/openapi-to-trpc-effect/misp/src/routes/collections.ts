import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionDescriptionSchema,
  CollectionFullNoElementsSchema,
  CollectionFullSchema,
  CollectionIdSchema,
  CollectionTypeSchema,
  DistributionLevelIdSchema,
  ModelIdSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  postCollectionsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })
          const M1 = BaseCollectionSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Collection: Schema.optionalKey(CollectionAddEditSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsEditCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]),
          type: Schema.optionalKey(CollectionTypeSchema),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 191, {
                expected: 'a string of at most 191 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['APT Campaign Collection'] }),
          ),
          description: Schema.optionalKey(CollectionDescriptionSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Collection: Schema.optionalKey(CollectionAddEditSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsDeleteCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Collection deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Collection deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/collections/delete/1'] }),
          ),
          id: Schema.optionalKey(ModelIdSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsViewCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Collection: Schema.optionalKey(CollectionFullSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsIndexFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['my_collections', 'org_collections']),
          'Collection.uuid': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['c99506a6-%'] }),
          ),
          'Collection.type': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['campaign%'] }),
          ),
          'Collection.name': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 191, {
                expected: 'a string of at most 191 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['APT Campaign%'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ Collection: Schema.optionalKey(CollectionFullNoElementsSchema) }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
