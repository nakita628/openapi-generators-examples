import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const articlesearchJsonRouter = t.router({
  getArticlesearchJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          fq: Schema.optionalKey(Schema.String),
          begin_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['newest', 'oldest'])),
          fl: Schema.optionalKey(Schema.String),
          hl: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          facet_field: Schema.optionalKey(Schema.String),
          facet_filter: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.Struct({
              docs: Schema.optionalKey(Schema.Array(DocSchema)),
              meta: Schema.optionalKey(
                Schema.Struct({
                  hits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
