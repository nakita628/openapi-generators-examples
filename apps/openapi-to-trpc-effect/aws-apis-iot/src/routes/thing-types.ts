import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CreateThingTypeResponseSchema,
  DeleteThingTypeResponseSchema,
  DeprecateThingTypeResponseSchema,
  DescribeThingTypeResponseSchema,
  ListThingTypesResponseSchema,
  SearchableAttributesSchema,
  TagSchema,
  ThingTypeDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const thingTypesRouter = t.router({
  getThingTypesThingTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingTypeName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeThingTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingTypeName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          thingTypeProperties: Schema.optionalKey(
            Schema.Struct({
              thingTypeDescription: Schema.optionalKey(
                (() => {
                  const M0 = ThingTypeDescriptionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The description of the thing type.',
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
              searchableAttributes: Schema.optionalKey(
                (() => {
                  const M0 = SearchableAttributesSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of searchable thing attribute names.',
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
                'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: 'Metadata which can be used to manage the thing type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateThingTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingTypesThingTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingTypeName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteThingTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeNameDeprecate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingTypeName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          undoDeprecate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeprecateThingTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          thingTypeName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListThingTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
