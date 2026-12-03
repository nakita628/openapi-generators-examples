import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CatSchema,
  DogSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnythingAllOfObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            a: Schema.optionalKey(Schema.String),
            b: Schema.optionalKey(Schema.String),
          }).fields,
          ...Schema.Struct({
            c: Schema.optionalKey(Schema.String),
            d: Schema.optionalKey(Schema.String),
          }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            a: Schema.optionalKey(Schema.String),
            b: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            c: Schema.optionalKey(Schema.String),
            d: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfPrimitive: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            a: Schema.optionalKey(Schema.String),
            b: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            c: Schema.optionalKey(Schema.String),
            d: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfPrimitive: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfObjectRef: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([Object1Schema, Object2Schema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(Schema.Union([Object1Schema, Object2Schema])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(Schema.Union([String1Schema, String2Schema])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(
              Schema.Union([
                Object1Schema,
                Object2Schema,
                Schema.Union([
                  (() => {
                    const M0 = CatSchema
                    const M1 = Schema.Struct({ pet_type: Schema.Literal('Cat') })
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
                  (() => {
                    const M0 = DogSchema
                    const M1 = Schema.Struct({ pet_type: Schema.Literal('Dog') })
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
                ]),
              ]),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
