import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  FilterSchema,
  ListEntitiesResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ListEntitiesRouter = t.router({
  postListEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Catalog: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
          EntityType: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The type of entities to retrieve.' }),
          FilterList: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(8))
              .annotate({
                description:
                  'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
              }),
          ),
          Sort: Schema.optionalKey(
            Schema.Struct({
              SortBy: Schema.optionalKey(
                (() => {
                  const M0 = SortBySchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              SortOrder: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({
              description:
                'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
            }),
          ),
          OwnershipType: Schema.optionalKey(
            Schema.Literals(['SELF', 'SHARED']).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
