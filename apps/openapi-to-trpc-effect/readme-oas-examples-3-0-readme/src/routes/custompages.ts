import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CustomPageSchema } from '../components'

const t = initTRPC.create()

export const custompagesRouter = t.router({
  getCustompages: t.procedure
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
  postCustompages: t.procedure.input(Schema.toStandardSchemaV1(CustomPageSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustompagesSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustompagesSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          title: Schema.String.annotate({ description: 'Title of the custom page.' }),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body formatted in Markdown (displayed by default).',
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
            }),
          ),
          htmlmode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                '**true** if `html` should be displayed, **false** if `body` should be displayed.',
            },
          ),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Visibility of the custom page.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustompagesSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
