import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CategorySchema
          const M1 = Schema.Unknown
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short title for the category. This is what will show in the sidebar.',
            }),
          ),
          type: Schema.Literals(['reference', 'guide'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('guide')))
            .annotate({
              description:
                'A category can be part of your reference or guide documentation, which is determined by this field.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesSlugDocs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
