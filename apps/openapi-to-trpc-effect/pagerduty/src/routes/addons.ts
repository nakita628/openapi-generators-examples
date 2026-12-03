import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { AddonReferenceSchema, AddonSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'include[]': Schema.optionalKey(Schema.Literal('services')),
          'service_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          filter: Schema.optionalKey(Schema.Literals(['full_page_addon', 'incident_show_addon'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ addons: Schema.Array(AddonReferenceSchema) })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addon: AddonSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ addon: AddonReferenceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ addon: AddonSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddonsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addon: AddonSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ addon: AddonSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
