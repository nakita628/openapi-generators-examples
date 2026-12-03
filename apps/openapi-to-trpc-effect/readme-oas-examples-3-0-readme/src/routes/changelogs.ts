import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ChangelogSchema } from '../components'

const t = initTRPC.create()

export const changelogsRouter = t.router({
  getChangelogs: t.procedure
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
  postChangelogs: t.procedure.input(Schema.toStandardSchemaV1(ChangelogSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChangelogsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChangelogsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          title: Schema.String.annotate({ description: 'Title of the changelog.' }),
          type: Schema.Literals(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          body: Schema.String.annotate({ description: 'Body content of the changelog.' }),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Visibility of the changelog.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangelogsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
